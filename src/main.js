const { MarkdownView, Menu, Notice, Plugin, TFile } = require("obsidian");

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
const { createRegionId } = require("./util/id");
const { ParameterSetupModal } = require("./ui/setup-modal");
const FoldSettingsTab = require("./ui/settings-tab");
const FoldOverviewModal = require("./ui/overview-modal");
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
function copyText(text) {
	const clipboard = typeof navigator === "undefined" ? null : navigator.clipboard;
	if (!clipboard?.writeText) {
		new Notice(t("notice.copyFailed"));
		return;
	}
	clipboard.writeText(text).then(
		() => new Notice(t("notice.copied")),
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
				displayMode: this.settings?.defaultDisplayMode || "standard",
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

	showRegionMenu(event, editorView, regionId) {
		const field = editorView.state.field(parameterFoldField, false);
		const region = field?.regions.find((item) => item.id === regionId);
		if (!region) return;
		const expanded = field.expanded.has(regionId);
		const menu = new Menu(this.app);
		menu.addItem((item) => item.setTitle(t("menu.insertOptions")).setIcon("plus").onClick(() => {
			const view = this.app.workspace.getActiveViewOfType(MarkdownView);
			if (view?.editor?.cm === editorView) this.openParameterSetup(view.editor);
		}));
		menu.addItem((item) => item.setTitle(t("menu.editOptions")).setIcon("pencil").onClick(() => {
			const view = this.app.workspace.getActiveViewOfType(MarkdownView);
			if (view?.editor?.cm === editorView) this.openParameterSetup(view.editor, region);
		}));
		menu.addItem((item) => item
			.setTitle(expanded ? t("menu.collapse") : t("menu.expand"))
			.setIcon(expanded ? "fold-vertical" : "unfold-vertical")
			.onClick(() => {
				editorView.dispatch({ effects: toggleRegionEffect.of(regionId) });
				void this.setRegionExpanded(region.filePath, regionId, !expanded);
			}));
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
		this.savedData = Object.assign(
			{ schemaVersion: DATA_SCHEMA_VERSION, foldsByFile: {} },
			(await this.loadData()) || {},
		);
		await this.migrateSavedData();
		this.settings = normalizeSettings(this.savedData.settings);
		// 界面语言必须在任何 t() 之前定下来：下面的功能区、命令名都只算一次。
		applyLanguageSetting(this.settings.language);
		this.applyLocalizedName();
		this.addSettingTab(new FoldSettingsTab(this.app, this));
		this.addRibbonIcon("list", t("ribbon.overview"), () => {
			new FoldOverviewModal(this.app, this).open();
		});
		this.registerEditorExtension([parameterFoldField, labelClickHandler]);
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
				if (forBlock.length) applyReadingRegions(code, forBlock);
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

	/**
	 * 插件在设置侧栏里的名字来自 manifest.json 的静态 name，Obsidian 没有 i18n 钩子，
	 * 只能按当前语言覆写内存里的清单名称。未文档化：重载后重新应用；若 Obsidian 某次
	 * 改成渲染时另取一份副本，这里就会失效，届时把 manifest.name 直接改成中文名即可。
	 */
	applyLocalizedName() {
		const name = t("plugin.name");
		if (!name) return;
		if (this.manifest) this.manifest.name = name;
		const manifests = this.app?.plugins?.manifests;
		const id = this.manifest?.id;
		if (id && manifests?.[id]) manifests[id].name = name;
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
		const pending = regionsToToggle(field.regions, field.expanded, target);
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
		// 默认不记忆展开状态：点开只是当次阅读方便，不该让笔记的可见内容依赖 data.json。
		if (!this.settings?.rememberExpanded) return;
		const records = this.savedData.foldsByFile[filePath] || [];
		const record = records.find((item) => item.id === regionId);
		if (!record) return;
		record.expanded = expanded;
		await this.saveData(this.savedData);
	}

	async setRegionDisplayMode(filePath, regionId, displayMode) {
		if (!filePath) return;
		if (displayMode !== "standard" && displayMode !== "options") return;
		const records = this.savedData.foldsByFile[filePath] || [];
		const record = records.find((item) => item.id === regionId);
		if (!record || record.displayMode === displayMode) return;
		record.displayMode = displayMode;
		await this.saveData(this.savedData);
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
			if (this.settings?.rememberExpanded && record.expanded) expandedIds.push(record.id);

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
