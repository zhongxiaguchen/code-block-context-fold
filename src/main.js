const { MarkdownView, Menu, Notice, Plugin, TFile } = require("obsidian");
const { EditorView } = require("@codemirror/view");

const {
	addRegionEffect,
	toggleRegionEffect,
	removeRegionEffect,
	restoreRegionsEffect,
	setRegionDisplayModeEffect,
	parameterFoldField,
	labelClickHandler,
} = require("./editor/decorations");
const { listCodeBlocks, findContainingCodeBlock } = require("./editor/blocks");
const { regionsToToggle } = require("./editor/bulk");
const { parseSelectedParameter } = require("./editor/selection");
const { buildAnchor } = require("./editor/anchor");
const { selectRecordCandidate } = require("./editor/recover");
const { parseParameterOptions } = require("./format/parameters");
const { countOccurrencesBefore } = require("./editor/sync");
const { createRegionId } = require("./util/id");
const { ParameterSetupModal } = require("./ui/setup-modal");
const FoldSettingsTab = require("./ui/settings-tab");
const FoldOverviewModal = require("./ui/overview-modal");
const { teardownOptionsPopup } = require("./ui/options-dom");
const { normalizeSettings } = require("./settings/defaults");
const { t, applyLanguageSetting } = require("./i18n");
const { applyReadingRegions } = require("./reading/render");
const { createTextSurface, resolveReadingRegions, findRenderedBlock } = require("./reading/source");
const {
	registerSelectedParameter,
	findRegisteredRegionAtCursor,
	findRegisteredRegionById,
} = require("./plugin/actions");
const {
	setActivePlugin,
	getActivePlugin,
	setContextRegionId,
	getContextRegionId,
} = require("./state");

const DATA_SCHEMA_VERSION = 3;

/** 两种显示方式的菜单项，文案随界面语言变化。 */
function displayModes() {
	return [
		{ value: "standard", title: t("menu.modeStandard") },
		{ value: "options", title: t("menu.modeOptions") },
	];
}

/**
 * 标签上的文字没法拖选（mousedown 被拦下来，好让单击不移动光标），
 * 所以给菜单提供复制入口，省得对着屏幕抄参数名。
 */
function copyText(text, message = t("notice.copied")) {
	const clipboard = typeof navigator === "undefined" ? null : navigator.clipboard;
	if (!clipboard?.writeText) {
		new Notice(t("notice.copyFailed"));
		return;
	}
	clipboard.writeText(text).then(
		() => new Notice(message),
		() => new Notice(t("notice.copyFailed")),
	);
}

module.exports = class CodeParameterFoldPlugin extends Plugin {
	openParameterSetup(editor, existing = null) {
		const file = this.app.workspace.getActiveFile();
		if (!file || !editor?.cm) return;
		const filePath = file.path;
		const snapshot = editor.getValue();
		const from = existing ? existing.labelFrom : editor.posToOffset(editor.getCursor("head"));
		const to = existing ? existing.bracketTo : from;
		const position = editor.offsetToPos(from);
		const insideBlock = Boolean(findContainingCodeBlock(editor, position.line, position.line));
		const initial = existing ? {
			...existing,
			label: snapshot.slice(existing.labelFrom, existing.labelTo),
			expression: snapshot.slice(from, to),
		} : null;
		new ParameterSetupModal(this.app, initial, async (expression, label) => {
			if (editor.getValue() !== snapshot || this.app.workspace.getActiveFile()?.path !== filePath) {
				throw new Error(t("notice.contentChanged"));
			}
			const fence = String.fromCharCode(96).repeat(3);
			const prefix = insideBlock ? "" : (position.ch > 0 ? "\n" : "") + fence + "text\n";
			const suffix = insideBlock ? "" : "\n" + fence + "\n";
			editor.replaceRange(prefix + expression + suffix, editor.offsetToPos(from), editor.offsetToPos(to));
			const labelFrom = from + prefix.length;
			const region = {
				id: existing?.id || createRegionId(),
				filePath,
				// 编辑已有折叠时保留它原来的显示方式；只有新建才回落到默认值
				displayMode: existing?.displayMode || this.settings?.defaultDisplayMode || "standard",
				label,
				expression,
				labelFrom,
				labelTo: labelFrom + label.length,
				bracketFrom: labelFrom + expression.indexOf("["),
				bracketTo: labelFrom + expression.length,
			};
			const effects = existing ? [removeRegionEffect.of(existing.id)] : [];
			effects.push(addRegionEffect.of(region));
			editor.cm.dispatch({ effects });
			await this.saveRegion(editor, region);
		}).open();
	}

	/** 悬停面板里的选项行：右键即复制选项值，并用 Notice 告知。 */
	copyOption(option) {
		const value = String(option?.value ?? "");
		if (!value) return;
		copyText(value, t("notice.optionCopied", { value }));
	}

	/**
	 * 阅读视图里右键标签：只放复制类操作和原文显隐。
	 * 编辑选项、切换显示方式那些要改动笔记或记录，留在编辑视图。
	 */
	showReadingRegionMenu(event, region, actions) {
		event.preventDefault();
		event.stopPropagation();
		const menu = new Menu(this.app);
		menu.addItem((item) => item
			.setTitle(t("menu.copyLabel"))
			.setIcon("copy")
			.onClick(() => copyText(region.label)));
		menu.addItem((item) => item
			.setTitle(t("menu.copyExpression"))
			.setIcon("copy")
			.onClick(() => copyText(region.expression)));
		if (actions?.toggleOriginal) {
			const expanded = Boolean(actions.expanded);
			menu.addItem((item) => item
				.setTitle(expanded ? t("menu.collapse") : t("menu.expand"))
				.setIcon(expanded ? "fold-vertical" : "unfold-vertical")
				.onClick(() => actions.toggleOriginal()));
		}
		menu.showAtMouseEvent(event);
	}

	showRegionMenu(event, editorView, regionId) {
		const field = editorView.state.field(parameterFoldField, false);
		const region = field?.regions.find((item) => item.id === regionId);
		if (!region) return;
		const expanded = field.expanded.has(regionId);
		const isOptions = region.displayMode === "options";
		const menu = new Menu(this.app);
		menu.addItem((item) => item.setTitle(t("menu.insertOptions")).setIcon("plus").onClick(() => {
			const view = this.app.workspace.getActiveViewOfType(MarkdownView);
			if (view?.editor?.cm === editorView) this.openParameterSetup(view.editor);
		}));
		menu.addItem((item) => item.setTitle(t("menu.editOptions")).setIcon("pencil").onClick(() => {
			const view = this.app.workspace.getActiveViewOfType(MarkdownView);
			if (view?.editor?.cm === editorView) this.openParameterSetup(view.editor, region);
		}));
		if (!isOptions) {
			menu.addItem((item) => item
				.setTitle(expanded ? t("menu.collapse") : t("menu.expand"))
				.setIcon(expanded ? "fold-vertical" : "unfold-vertical")
				.onClick(() => {
					editorView.dispatch({ effects: toggleRegionEffect.of(regionId) });
					void this.setRegionExpanded(region.filePath, regionId, !expanded);
				}));
		}
		menu.addItem((item) => item
			.setTitle(t("menu.copyLabel"))
			.setIcon("copy")
			.onClick(() => copyText(region.label)));
		menu.addItem((item) => item
			.setTitle(t("menu.copyExpression"))
			.setIcon("copy")
			.onClick(() => copyText(region.expression)));
		for (const mode of displayModes()) {
			menu.addItem((item) => item
				.setTitle(`${mode.title}${region.displayMode === mode.value ? t("menu.modeCurrent") : ""}`)
				.setIcon(region.displayMode === mode.value ? "check" : "list")
				.onClick(() => {
					if (mode.value === "options" && !parseParameterOptions(region.expression).length) {
						new Notice(t("notice.noOptions"));
						return;
					}
					editorView.dispatch({ effects: setRegionDisplayModeEffect.of({
						regionId, displayMode: mode.value,
					}) });
					void this.setRegionDisplayMode(region.filePath, regionId, mode.value);
				}));
		}
		menu.addItem((item) => item.setTitle(t("menu.remove")).setIcon("x").onClick(() => {
			editorView.dispatch({ effects: removeRegionEffect.of(regionId) });
			void this.removeSavedRegion(region.filePath, regionId);
		}));
		menu.showAtMouseEvent(event);
	}

	async onload() {
		setActivePlugin(this);
		this.readingSourceCache = new Map();
		this.persistTimer = null;
		this.savedData = Object.assign(
			{ schemaVersion: DATA_SCHEMA_VERSION, foldsByFile: {} },
			(await this.loadData()) || {},
		);
		await this.migrateSavedData();
		this.settings = normalizeSettings(this.savedData.settings);
		// 界面语言必须在任何 t() 之前定下来：下面的功能区、命令名都只算一次。
		applyLanguageSetting(this.settings.language);
		this.addSettingTab(new FoldSettingsTab(this.app, this));
		this.addRibbonIcon("list", t("ribbon.overview"), () => {
			new FoldOverviewModal(this.app, this).open();
		});
		this.registerEditorExtension([
			parameterFoldField,
			labelClickHandler,
			EditorView.updateListener.of((update) => this.handleEditorUpdate(update)),
		]);
		// 阅读视图：把保存的记录按锚点投影到渲染后的代码块上，与编辑视图同一套匹配
		this.registerMarkdownPostProcessor(async (element, context) => {
			if (!this.settings.readingView) return;
			const records = this.savedData.foldsByFile[context.sourcePath];
			if (!records?.length) return;
			const codes = element.querySelectorAll("pre > code");
			if (!codes.length) return;

			const source = await this.getReadingSource(context.sourcePath);
			if (!source) return;

			const regions = resolveReadingRegions(source.surface, source.blocks, records, {
				respectExpanded: Boolean(this.settings?.rememberExpanded),
			});
			if (!regions.length) return;

			const used = new Set();
			for (const code of codes) {
				const block = findRenderedBlock(source.blocks, source.text, code.textContent, used);
				if (!block || used.has(block.index)) continue;
				used.add(block.index);
				const forBlock = regions.filter((region) => region.blockIndex === block.index);
				if (forBlock.length) {
					applyReadingRegions(code, forBlock, {
						onContextMenu: (event, region, actions) =>
							this.showReadingRegionMenu(event, region, actions),
					});
				}
			}
		});
		this.app.workspace.onLayoutReady(() => this.restoreActiveView());
		this.registerEvent(
			this.app.workspace.on("file-open", () => {
				window.setTimeout(() => this.restoreActiveView(), 50);
			}),
		);
		this.registerEvent(
			this.app.vault.on("rename", async (file, oldPath) => {
				this.readingSourceCache.delete(oldPath);
				const records = this.savedData.foldsByFile[oldPath];
				if (!records) return;
				delete this.savedData.foldsByFile[oldPath];
				this.savedData.foldsByFile[file.path] = records;
				await this.saveData(this.savedData);
			}),
		);
		this.registerEvent(
			this.app.vault.on("modify", (file) => {
				this.readingSourceCache.delete(file.path);
			}),
		);

		this.registerEvent(
			this.app.workspace.on("editor-menu", (menu, editor) => {
				menu.addItem((item) => item
					.setTitle(t("menu.insertOptions"))
					.setIcon("plus")
					.setSection("action")
					.onClick(() => this.openParameterSetup(editor)));
				const registered =
					findRegisteredRegionById(editor, getContextRegionId()) ||
					findRegisteredRegionAtCursor(editor);
				setContextRegionId(null);
				if (registered) {
					menu.addItem((item) => item
						.setTitle(t("menu.editOptions"))
						.setIcon("pencil")
						.setSection("action")
						.onClick(() => this.openParameterSetup(editor, registered.region)));
					if (registered.region.displayMode !== "options") {
						menu.addItem((item) =>
							item
								.setTitle(registered.expanded ? t("menu.collapse") : t("menu.expand"))
								.setIcon(registered.expanded ? "fold-vertical" : "unfold-vertical")
								.setSection("action")
								.onClick(() => {
									registered.editorView.dispatch({
										effects: toggleRegionEffect.of(registered.region.id),
									});
									this.setRegionExpanded(
										registered.region.filePath,
										registered.region.id,
										!registered.expanded,
									);
								}),
						);
					}
					for (const mode of displayModes()) {
						const current = registered.region.displayMode === mode.value;
						menu.addItem((item) => {
							item
								.setTitle(`${mode.title}${current ? t("menu.modeCurrent") : ""}`)
								.setIcon(current ? "check" : mode.value === "options" ? "list" : "minus")
								.setSection("action");
							if (!current) {
								item.onClick(() => {
									if (
										mode.value === "options" &&
										!parseParameterOptions(registered.region.expression).length
									) {
										new Notice(t("notice.noOptions"));
										return;
									}
									registered.editorView.dispatch({
										effects: setRegionDisplayModeEffect.of({
											regionId: registered.region.id,
											displayMode: mode.value,
										}),
									});
									this.setRegionDisplayMode(
										registered.region.filePath,
										registered.region.id,
										mode.value,
									);
								});
							}
						});
					}
					menu.addItem((item) =>
						item
							.setTitle(t("menu.remove"))
							.setIcon("x")
							.setSection("action")
							.onClick(() => {
								registered.editorView.dispatch({
									effects: removeRegionEffect.of(registered.region.id),
								});
								this.removeSavedRegion(
									registered.region.filePath,
									registered.region.id,
								);
							}),
					);
					return;
				}

				if (parseSelectedParameter(editor)) {
					menu.addItem((item) =>
						item
							.setTitle(t("menu.foldSelection"))
							.setIcon("fold-vertical")
							.setSection("action")
							.onClick(() => registerSelectedParameter(editor)),
					);
				}
			}),
		);

		this.addCommand({
			id: "fold-selected-parameter",
			name: t("cmd.foldSelection"),
			editorCheckCallback: (checking, editor) => {
				const available = Boolean(parseSelectedParameter(editor));
				if (available && !checking) registerSelectedParameter(editor);
				return available;
			},
		});

		this.addCommand({
			id: "open-fold-overview",
			name: t("cmd.overview"),
			callback: () => {
				new FoldOverviewModal(this.app, this).open();
			},
		});

		this.addCommand({
			id: "expand-all-folds-in-note",
			name: t("cmd.expandAll"),
			editorCheckCallback: (checking, editor) =>
				this.bulkToggle(editor, true, checking),
		});

		this.addCommand({
			id: "collapse-all-folds-in-note",
			name: t("cmd.collapseAll"),
			editorCheckCallback: (checking, editor) =>
				this.bulkToggle(editor, false, checking),
		});

		this.addCommand({
			id: "remove-parameter-fold-at-cursor",
			name: t("cmd.removeAtCursor"),
			editorCheckCallback: (checking, editor) => {
				const registered = findRegisteredRegionAtCursor(editor);
				if (registered && !checking) {
					registered.editorView.dispatch({
						effects: removeRegionEffect.of(registered.region.id),
					});
					this.removeSavedRegion(
						registered.region.filePath,
						registered.region.id,
					);
				}
				return Boolean(registered);
			},
		});
	}

	/**
	 * 阅读视图要拿到「源码全文」，才能像编辑视图那样按锚点打分定位。
	 * 一次渲染里同一篇笔记的多个代码块共享这份快照；文件改动时缓存失效。
	 */
	async getReadingSource(path) {
		const cached = this.readingSourceCache.get(path);
		if (cached) return cached;

		const file = this.app.vault.getAbstractFileByPath(path);
		if (!(file instanceof TFile)) return null;

		const text = await this.app.vault.cachedRead(file);
		const surface = createTextSurface(text);
		const entry = { text, surface, blocks: listCodeBlocks(surface) };
		this.readingSourceCache.set(path, entry);
		return entry;
	}

	async saveSettings() {
		this.savedData.settings = this.settings;
		await this.saveData(this.savedData);
	}

	async migrateSavedData() {
		let changed = this.savedData.schemaVersion !== DATA_SCHEMA_VERSION;
		const seenIds = new Set();

		for (const records of Object.values(this.savedData.foldsByFile || {})) {
			for (const record of records) {
				// 历史上 id 只有两种：parameter-fold-<uuid> 和
				// parameter-fold-<base36 时间戳>-<随机>，都唯一可用。
				// 旧版用 /^parameter-fold-\d+$/ 判断 legacy，而纯数字格式从未出现过，
				// 那条分支实际不可达。这里只补「缺失」和「同一文件内重复」两种情况，
				// 不去改写已有的 base36 id（否则老环境没有 randomUUID 时会每次启动重写一遍）。
				const missingId = !record.id;
				if (missingId || seenIds.has(record.id)) {
					record.id = createRegionId();
					changed = true;
				}
				seenIds.add(record.id);

				if (!record.anchor) {
					const bracketFrom = record.expression?.indexOf("[") ?? -1;
					record.anchor = {
						label:
							bracketFrom > 0
								? record.expression.slice(0, bracketFrom).trimEnd()
								: "",
						language: "",
						blockIndex: -1,
						lineHint: null,
						prefix: "",
						suffix: "",
					};
					changed = true;
				}

				if (record.displayMode !== "options" && record.displayMode !== "standard") {
					record.displayMode = "standard";
					changed = true;
				}
			}
		}

		this.savedData.schemaVersion = DATA_SCHEMA_VERSION;
		if (changed) await this.saveData(this.savedData);
	}

	onunload() {
		if (getActivePlugin() === this) setActivePlugin(null);
		teardownOptionsPopup();
		if (this.persistTimer) {
			window.clearTimeout(this.persistTimer);
			this.persistTimer = null;
			void this.saveData(this.savedData);
		}
	}

	clearPendingPersist() {
		if (this.persistTimer) {
			window.clearTimeout(this.persistTimer);
			this.persistTimer = null;
		}
	}

	persistSoon() {
		this.clearPendingPersist();
		this.persistTimer = window.setTimeout(() => {
			this.persistTimer = null;
			void this.saveData(this.savedData);
		}, 300);
	}

	/**
	 * 普通折叠展开后，原文就是可编辑的文档文本。字段更新时 region 已重新取词，
	 * 这里把变化同步进 data.json 的记录（表达式、锚点、重复序号），
	 * 这样折叠回去、切阅读视图或重新打开笔记时用的都是修改后的内容。
	 */
	handleEditorUpdate(update) {
		if (!update.docChanged) return;
		const field = update.state.field(parameterFoldField, false);
		if (!field?.regions?.length) return;
		const view = this.app.workspace.getActiveViewOfType(MarkdownView);
		if (!view?.file || view.editor?.cm !== update.view) return;
		const records = this.savedData.foldsByFile[view.file.path];
		if (!records?.length) return;

		const text = update.state.doc.toString();
		const surface = createTextSurface(text);
		const blocks = listCodeBlocks(surface);
		let dirty = false;
		for (const region of field.regions) {
			const record = records.find((item) => item.id === region.id);
			if (!record) continue;
			const occurrence = countOccurrencesBefore(text, region.expression, region.labelFrom);
			const nextAnchor = buildAnchor(surface, region, blocks);
			if (
				record.expression === region.expression &&
				record.occurrence === occurrence &&
				JSON.stringify(record.anchor) === JSON.stringify(nextAnchor)
			) {
				continue;
			}
			record.expression = region.expression;
			record.occurrence = occurrence;
			record.anchor = nextAnchor;
			dirty = true;
		}
		if (dirty) this.persistSoon();
	}

	async saveRegion(editor, region) {
		const file = this.app.workspace.getActiveFile();
		if (!file) return;

		const text = editor.getValue();
		let occurrence = 0;
		let position = text.indexOf(region.expression);
		while (position >= 0 && position < region.labelFrom) {
			occurrence += 1;
			position = text.indexOf(region.expression, position + region.expression.length);
		}

		const records = this.savedData.foldsByFile[file.path] || [];
		const record = {
			id: region.id,
			expression: region.expression,
			occurrence,
			expanded: false,
			displayMode: region.displayMode || "standard",
			anchor: buildAnchor(editor, region),
		};
		this.savedData.foldsByFile[file.path] = [
			...records.filter(
				(item) =>
					item.id !== record.id &&
					(item.expression !== record.expression ||
					item.occurrence !== record.occurrence),
			),
			record,
		];
		await this.saveData(this.savedData);
	}

	/** 当前笔记里所有折叠一起展开或收起；命令是否可用也由它判断。 */
	bulkToggle(editor, target, checking) {
		const field = editor?.cm?.state.field(parameterFoldField, false);
		if (!field) return false;
		// 选项药丸没有展开态，不参与「全部展开 / 全部收起」
		const toggleable = field.regions.filter((region) => region.displayMode !== "options");
		const pending = regionsToToggle(toggleable, field.expanded, target);
		if (checking) return pending.length > 0;
		if (!pending.length) return false;
		editor.cm.dispatch({
			effects: pending.map((region) => toggleRegionEffect.of(region.id)),
		});
		if (this.settings?.rememberExpanded) {
			const filePath = this.app.workspace.getActiveViewOfType(MarkdownView)?.file?.path;
			const records = this.savedData.foldsByFile[filePath] || [];
			let changed = false;
			for (const region of pending) {
				const record = records.find((item) => item.id === region.id);
				if (record && record.expanded !== target) {
					record.expanded = target;
					changed = true;
				}
			}
			if (changed) void this.saveData(this.savedData);
		}
		return true;
	}

	async setRegionExpanded(filePath, regionId, expanded) {
		if (!filePath) return;
		const remember = Boolean(this.settings?.rememberExpanded);
		const pendingSync = this.persistTimer !== null;
		// 默认不记忆展开状态：点开只是当次阅读方便，不该让笔记的可见内容依赖 data.json。
		// 但若刚编辑过展开的原文，收起时至少把尚未落盘的修改一起写下去。
		if (!remember) {
			if (!pendingSync) return;
			this.clearPendingPersist();
			await this.saveData(this.savedData);
			return;
		}
		const records = this.savedData.foldsByFile[filePath] || [];
		const record = records.find((item) => item.id === regionId);
		const changed = Boolean(record && record.expanded !== expanded);
		if (record) record.expanded = expanded;
		if (!changed && !pendingSync) return;
		this.clearPendingPersist();
		await this.saveData(this.savedData);
	}

	async setRegionDisplayMode(filePath, regionId, displayMode) {
		if (!filePath) return;
		if (displayMode !== "standard" && displayMode !== "options") return;
		const records = this.savedData.foldsByFile[filePath] || [];
		const record = records.find((item) => item.id === regionId);
		if (!record) return;
		let changed = false;
		if (record.displayMode !== displayMode) {
			record.displayMode = displayMode;
			changed = true;
		}
		// 选项药丸没有展开态，切过去时把旧的展开记录清掉，之后切回普通折叠也不会莫名展开
		if (displayMode === "options" && record.expanded) {
			record.expanded = false;
			changed = true;
		}
		if (!changed) return;
		await this.saveData(this.savedData);
		// 同篇笔记可能同时在分屏里开着阅读视图：主动重渲染，避免还停在旧显示方式
		for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
			const view = leaf.view;
			if (view?.file?.path !== filePath) continue;
			if (typeof view.getMode === "function" && view.getMode() !== "preview") continue;
			view.previewMode?.rerender?.(true);
		}
	}

	async removeSavedRegion(filePath, regionId) {
		if (!filePath) return;
		const records = this.savedData.foldsByFile[filePath] || [];
		const remaining = records.filter((item) => item.id !== regionId);
		if (remaining.length === records.length) return;
		if (remaining.length) this.savedData.foldsByFile[filePath] = remaining;
		else delete this.savedData.foldsByFile[filePath];
		await this.saveData(this.savedData);
	}

	restoreActiveView() {
		const view = this.app.workspace.getActiveViewOfType(MarkdownView);
		if (!view?.file || !view.editor?.cm) return;

		const records = this.savedData.foldsByFile[view.file.path] || [];
		const text = view.editor.getValue();
		const blocks = listCodeBlocks(view.editor);
		const regions = [];
		const expandedIds = [];
		let recordsChanged = false;

		for (const record of records) {
			const match = selectRecordCandidate(view.editor, record, blocks);
			if (!match) continue;

			const bracketFromInExpression = match.expression.indexOf("[");
			if (bracketFromInExpression <= 0 || !match.expression.endsWith("]")) continue;
			const label = match.label || match.expression.slice(0, bracketFromInExpression).trimEnd();
			const region = {
				id: record.id,
				filePath: view.file.path,
				displayMode: record.displayMode || "standard",
				label,
				expression: match.expression,
				labelFrom: match.position,
				labelTo: match.position + label.length,
				bracketFrom: match.position + bracketFromInExpression,
				bracketTo: match.position + match.expression.length,
			};
			regions.push(region);
			const isOptions = record.displayMode === "options";
			if (isOptions && record.expanded) {
				record.expanded = false;
				recordsChanged = true;
			}
			if (!isOptions && this.settings?.rememberExpanded && record.expanded) {
				expandedIds.push(record.id);
			}

			let occurrence = 0;
			let position = text.indexOf(match.expression);
			while (position >= 0 && position < match.position) {
				occurrence += 1;
				position = text.indexOf(match.expression, position + match.expression.length);
			}
			const nextAnchor = buildAnchor(view.editor, region, blocks);
			if (
				record.expression !== match.expression ||
				record.occurrence !== occurrence ||
				JSON.stringify(record.anchor) !== JSON.stringify(nextAnchor)
			) {
				record.expression = match.expression;
				record.occurrence = occurrence;
				record.anchor = nextAnchor;
				recordsChanged = true;
			}
		}

		view.editor.cm.dispatch({
			effects: restoreRegionsEffect.of({ regions, expandedIds }),
		});
		if (recordsChanged) void this.saveData(this.savedData);
	}
};
