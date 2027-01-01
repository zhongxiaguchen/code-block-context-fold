/* 由 scripts/build.mjs 生成，请勿直接编辑；源码在 src/ */
"use strict";
const __modules = Object.create(null);
const __cache = Object.create(null);
function __require(id) {
	if (__cache[id]) return __cache[id].exports;
	const module = { exports: {} };
	__cache[id] = module;
	__modules[id](module, module.exports, __require);
	return module.exports;
}
__modules["./src/i18n/strings.js"] = function (module, exports, __require) {
/**
 * 界面文案。两组 key 必须完全一致，test/i18n.test.mjs 会强制检查。
 *
 * 占位符写法：{name}，由 t() 替换。
 */

const MESSAGES = {
	en: {
		"menu.insertOptions": "Insert parameter options…",
		"menu.editOptions": "Edit parameter options…",
		"menu.expand": "Expand",
		"menu.collapse": "Collapse",
		"menu.modeStandard": "Display: plain fold",
		"menu.modeOptions": "Display: options popup",
		"menu.modeCurrent": " (current)",
		"menu.remove": "Remove fold",
		"menu.foldSelection": "Fold selected parameter",
		"menu.copyLabel": "Copy tag name",
		"menu.copyExpression": "Copy full fold",

		"notice.noOptions": "No options found to display",
		"notice.contentChanged": "The note or the active file changed — reopen the settings from the context menu",
		"notice.saveFailed": "Save failed, please try again",
		"notice.selectionInvalid": "Select a complete name[content] inside a single code block (multi-line is fine)",
		"notice.noEditor": "This editor does not support parameter folding",
		"notice.copied": "Copied",
		"notice.optionCopied": "Copied option: {value}",
		"notice.copyFailed": "Copy failed — the clipboard is not available",
		"options.copyHint": "Right-click to copy",

		"cmd.foldSelection": "Fold the selected parameter",
		"cmd.removeAtCursor": "Remove the fold at the cursor",
		"cmd.overview": "Open fold overview",
		"cmd.expandAll": "Expand all folds in this note",
		"cmd.collapseAll": "Collapse all folds in this note",

		"ribbon.overview": "Fold overview",

		"a11y.toggle": "{label}: click to expand or collapse",
		"a11y.optionsEditor": "{label}: hover for options, right-click to edit",
		"a11y.optionsReading": "{label}: hover for options, right-click to copy",

		"modal.titleEdit": "Edit parameter options",
		"modal.titleInsert": "Insert parameter options",
		"modal.intro": "1. Name the parameter → 2. Add options and comments → 3. Save. Separators are generated for you.",
		"modal.name": "Parameter name",
		"modal.namePlaceholder": "e.g. Blend mode",
		"modal.optionsHeading": "Options and comments",
		"modal.value": "Option value",
		"modal.valuePlaceholder": "e.g. Normal",
		"modal.comment": "Comment (optional)",
		"modal.commentPlaceholder": "e.g. cull back faces, the default",
		"modal.removeRow": "Remove this option",
		"modal.addRow": "+ Add an option",
		"modal.hint": "One option per line; // starts a comment. Parameter names, option values and comments cannot contain brackets.",
		"modal.cancel": "Cancel",
		"modal.saveEdit": "Save changes",
		"modal.saveInsert": "Insert and fold",
		"confirm.ok": "Continue",

		"settings.defaultMode.name": "Default display mode",
		"settings.defaultMode.desc": "Which form new folds take. Existing folds can be switched individually from the tag's context menu.",
		"settings.modeStandard": "Plain fold (click the tag to expand)",
		"settings.modeOptions": "Options popup (hover to see the options)",
		"settings.reading.name": "Also fold in reading view",
		"settings.reading.desc": "When off, folds only apply in the editor; reading view and PDF export keep the original text.",
		"settings.language.name": "Interface language",
		"settings.language.desc": "Follow Obsidian, or pin this plugin to one language. The ribbon tooltip and command names update after a reload.",
		"settings.languageAuto": "Follow Obsidian",
		"settings.languageZh": "Chinese",
		"settings.languageEn": "English",
		"settings.overview.name": "Fold overview",
		"settings.remember.name": "Remember expanded state",
		"settings.remember.desc": "On by default: the expanded state is written to data.json, so a fold you opened is still open next time, in both the editor and reading view. Turn it off to have notes always open collapsed, with the state lasting only for this session.",
		"settings.overview.desc": "Browse every fold in the vault, jump to its note, and clean up records for deleted notes.",
		"settings.overview.open": "Open",
		"settings.privacy": "Fold records are stored in this plugin's data.json. They include note paths and snippets of note text — do not share that file.",

		"overview.title": "Fold overview",
		"overview.summary": "{notes} notes, {count} folds",
		"overview.summaryFiltered": "{matched} of {total} folds in {notes} notes",
		"overview.empty": "No folds yet.",
		"overview.emptyFiltered": "No matching folds.",
		"overview.countSuffix": "{count} folds",
		"overview.staleTitle": "Stale — note no longer exists: {count}",
		"overview.cleanStale": "Clean up records for these {count} notes",
		"overview.cleanStaleConfirmTitle": "Delete stale records?",
		"overview.cleanStaleConfirmBody": "Records for {count} notes will be removed. This cannot be undone.",
		"overview.cleanStaleConfirm": "Delete them",
		"overview.badgeOptions": "Popup",
		"overview.badgeStandard": "Fold",
		"overview.badgeExpanded": "Expanded",
		"overview.remove": "Delete",
		"overview.search": "Search tags, options or note names",

		"error.nameRequired": "Please enter a parameter name",
		"error.nameInvalid": "The parameter name cannot contain line breaks or brackets",
		"error.optionsRequired": "Add at least one option",
		"error.valueRequired": "Every option needs a value",
		"error.valueInvalid": "Option values cannot contain line breaks or brackets",
		"error.valueSlash": "Option values cannot contain // — it starts a comment",
		"error.commentInvalid": "Comments cannot contain brackets",
	},

	zh: {
		"menu.insertOptions": "插入参数选项…",
		"menu.editOptions": "编辑参数选项…",
		"menu.expand": "展开参数内容",
		"menu.collapse": "收起参数内容",
		"menu.modeStandard": "显示方式：普通折叠",
		"menu.modeOptions": "显示方式：选项悬浮弹窗",
		"menu.modeCurrent": "（当前）",
		"menu.remove": "取消参数折叠",
		"menu.foldSelection": "折叠选中参数",
		"menu.copyLabel": "复制标签名",
		"menu.copyExpression": "复制完整表达式",

		"notice.noOptions": "没有找到可显示的参数选项",
		"notice.contentChanged": "笔记内容或当前文件已变化，请重新右键打开设置",
		"notice.saveFailed": "保存失败，请重试",
		"notice.selectionInvalid": "请在同一个代码块内选中完整的“参数[内容]”，支持多行",
		"notice.noEditor": "当前编辑器不支持参数折叠",
		"notice.copied": "已复制",
		"notice.optionCopied": "已复制选项：{value}",
		"notice.copyFailed": "复制失败，剪贴板不可用",
		"options.copyHint": "右键复制",

		"cmd.foldSelection": "折叠选中的参数内容",
		"cmd.removeAtCursor": "取消光标处的参数折叠",
		"cmd.overview": "打开折叠总览",
		"cmd.expandAll": "展开本篇全部折叠",
		"cmd.collapseAll": "收起本篇全部折叠",

		"ribbon.overview": "折叠总览",

		"a11y.toggle": "{label}：点击展开或收起",
		"a11y.optionsEditor": "{label}：悬浮查看选项，右键编辑",
		"a11y.optionsReading": "{label}：悬浮查看选项，右键复制",

		"modal.titleEdit": "编辑参数选项",
		"modal.titleInsert": "插入参数选项",
		"modal.intro": "1. 设置参数名称 → 2. 添加选项和注释 → 3. 保存为悬浮弹窗。分隔符会自动生成。",
		"modal.name": "参数名称",
		"modal.namePlaceholder": "例如：混合模式",
		"modal.optionsHeading": "选项与注释",
		"modal.value": "选项名称",
		"modal.valuePlaceholder": "例如：Normal",
		"modal.comment": "注释（可选）",
		"modal.commentPlaceholder": "例如：剔除背面，默认值",
		"modal.removeRow": "删除此选项",
		"modal.addRow": "+ 添加一个选项",
		"modal.hint": "每行一个选项，// 之后是注释。参数名、选项名和注释里不能出现方括号。",
		"modal.cancel": "取消",
		"modal.saveEdit": "保存修改",
		"modal.saveInsert": "插入并折叠",
		"confirm.ok": "继续",

		"settings.defaultMode.name": "默认显示方式",
		"settings.defaultMode.desc": "新折叠的项目用哪种形态；已有项目可在标签上右键单独切换。",
		"settings.modeStandard": "普通折叠（点标签展开）",
		"settings.modeOptions": "选项悬浮弹窗（悬停看选项）",
		"settings.reading.name": "阅读视图也折叠",
		"settings.reading.desc": "关闭后只在编辑视图生效，阅读视图和导出 PDF 保持原文。",
		"settings.language.name": "界面语言",
		"settings.language.desc": "跟随 Obsidian，或把本插件固定为某一种语言。功能区按钮提示与命令名称需要重载后更新。",
		"settings.languageAuto": "跟随 Obsidian",
		"settings.languageZh": "中文",
		"settings.languageEn": "English",
		"settings.overview.name": "折叠总览",
		"settings.remember.name": "记住展开状态",
		"settings.remember.desc": "默认开启：展开状态会写进 data.json，点开过的折叠下次打开仍是展开的，阅读视图一并还原。关闭后笔记总是以收起状态打开，展开只在本次会话有效。",
		"settings.overview.desc": "查看本库所有折叠、跳到对应笔记，以及清理已失效的记录。",
		"settings.overview.open": "打开",
		"settings.privacy": "折叠记录保存在本插件目录的 data.json 里，含笔记路径与正文片段，请勿分享该文件。",

		"overview.title": "折叠总览",
		"overview.summary": "{notes} 篇笔记，共 {count} 处折叠",
		"overview.summaryFiltered": "匹配 {matched} / 共 {total} 处，{notes} 篇笔记",
		"overview.empty": "还没有任何折叠。",
		"overview.emptyFiltered": "没有匹配的折叠。",
		"overview.countSuffix": "{count} 处",
		"overview.staleTitle": "已失效（笔记不存在）　{count} 篇",
		"overview.cleanStale": "清理这 {count} 篇的失效记录",
		"overview.cleanStaleConfirmTitle": "确定删除失效记录？",
		"overview.cleanStaleConfirmBody": "将删除 {count} 篇笔记下的全部折叠记录，且不可撤销。",
		"overview.cleanStaleConfirm": "删除",
		"overview.badgeOptions": "弹窗",
		"overview.badgeStandard": "折叠",
		"overview.badgeExpanded": "已展开",
		"overview.remove": "删除",
		"overview.search": "搜索标签、选项或笔记名",

		"error.nameRequired": "请填写参数名称",
		"error.nameInvalid": "参数名称不能包含换行或方括号",
		"error.optionsRequired": "请至少添加一个选项",
		"error.valueRequired": "每个选项都需要填写名称",
		"error.valueInvalid": "选项名称不能包含换行或方括号",
		"error.valueSlash": "选项名称不能包含 //，它会被当成注释起点",
		"error.commentInvalid": "注释不能包含方括号",
	},
};

module.exports = { MESSAGES };
};
__modules["./src/i18n/index.js"] = function (module, exports, __require) {
const { MESSAGES } = __require("./src/i18n/strings.js");

const FALLBACK = "en";

let cachedLanguage = null;

/**
 * Obsidian 把界面语言放在 localStorage 的 language 字段里，形如 zh、zh-TW、en。
 * 没有 window（Node 测试环境）或读不到时一律退回英文。
 */
function detectLanguage() {
	try {
		if (typeof window === "undefined") return FALLBACK;
		const raw = window.localStorage.getItem("language") || "";
		return String(raw).toLowerCase().startsWith("zh") ? "zh" : FALLBACK;
	} catch {
		return FALLBACK;
	}
}

function getLanguage() {
	if (!cachedLanguage) cachedLanguage = detectLanguage();
	return cachedLanguage;
}

/** 只给测试和“强制语言”用；正常运行时不调用。 */
function setLanguage(language) {
	cachedLanguage = MESSAGES[language] ? language : FALLBACK;
}

/**
 * 按设置项决定界面语言：显式指定 zh / en 就照办，其余（含 auto）跟随 Obsidian。
 * 设置页改语言时调用，之后所有 t() 立刻使用新语言。
 */
function applyLanguageSetting(setting) {
	const language = setting === "zh" || setting === "en" ? setting : detectLanguage();
	setLanguage(language);
	return getLanguage();
}

function interpolate(text, vars) {
	if (!vars) return text;
	return text.replace(/\{(\w+)\}/g, (match, name) =>
		Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match,
	);
}

function t(key, vars) {
	const language = getLanguage();
	const table = MESSAGES[language] || MESSAGES[FALLBACK];
	const text = table[key] ?? MESSAGES[FALLBACK][key] ?? key;
	return interpolate(text, vars);
}

module.exports = { t, getLanguage, setLanguage, applyLanguageSetting, detectLanguage, FALLBACK };
};
__modules["./src/format/parameters.js"] = function (module, exports, __require) {
/**
 * 参数表达式的解析与序列化。
 *
 * 存储格式：`参数名[ 每行一个选项 ]`，`//` 之后到行尾是注释。
 *
 *   混合模式[
 *     Normal//正常混合
 *     Add//相加，越高越亮
 *   ]
 *
 * 用换行分隔选项（而不是某个分隔符），参数名、选项名和注释里就都能自由出现
 * `_`、`=`、括号以外的符号；只有方括号仍然是结构字符。
 */

const { t } = __require("./src/i18n/index.js");

/** 报错文案随界面语言变化，code 保持不变，便于调用方和测试按类型判断。 */
function fail(code) {
	const error = new Error(t(`error.${code}`));
	error.code = code;
	return error;
}

function parseParameterOptions(expression) {
	const bracketFrom = expression.indexOf("[");
	if (bracketFrom < 0 || !expression.endsWith("]")) return [];
	const content = expression.slice(bracketFrom + 1, -1);
	return content
		.split("\n")
		.map((line) => line.trim())
		.filter(Boolean)
		.map((line) => {
			const commentFrom = line.indexOf("//");
			const value = (commentFrom >= 0 ? line.slice(0, commentFrom) : line).trim();
			const comment = commentFrom >= 0 ? line.slice(commentFrom + 2).trim() : "";
			return value ? { value, comment } : null;
		})
		.filter(Boolean);
}

function serializeParameterOptions(label, options) {
	label = String(label || "").trim();
	if (!label) throw fail("nameRequired");
	if (/[\r\n\[\]]/.test(label)) throw fail("nameInvalid");
	if (!options.length) throw fail("optionsRequired");

	const parts = options.map((option) => {
		const value = String(option.value || "").trim();
		// 注释允许换行输入，但落盘时压成一行——换行现在是选项分隔符
		const comment = String(option.comment || "").replace(/\s+/g, " ").trim();
		if (!value) throw fail("valueRequired");
		if (/[\r\n\[\]]/.test(value)) throw fail("valueInvalid");
		if (value.includes("//")) throw fail("valueSlash");
		if (/[\[\]]/.test(comment)) throw fail("commentInvalid");
		return "  " + value + (comment ? "//" + comment : "");
	});

	return label + "[\n" + parts.join("\n") + "\n]";
}

module.exports = { parseParameterOptions, serializeParameterOptions };
};
__modules["./src/state.js"] = function (module, exports, __require) {
/**
 * 跨模块共享的插件级状态。
 *
 * CodeMirror 的装饰与事件处理不持有插件实例，因此通过这里访问当前插件。
 * 单独成模块是为了避免 editor/ 与 main 之间形成循环依赖。
 */

let activePlugin = null;
let contextRegionId = null;

function setActivePlugin(plugin) {
	activePlugin = plugin;
}

function getActivePlugin() {
	return activePlugin;
}

function setContextRegionId(regionId) {
	contextRegionId = regionId;
}

function getContextRegionId() {
	return contextRegionId;
}

module.exports = {
	setActivePlugin,
	getActivePlugin,
	setContextRegionId,
	getContextRegionId,
};
};
__modules["./src/ui/panel-modifiers.js"] = function (module, exports, __require) {
/**
 * 选项面板「按住修饰键显示全部注释」的状态机。
 *
 * 只记录当前按住了哪些修饰键（Shift / Control），不碰 DOM，便于单测。
 * `onChange` 只在「面板是否处于全部显示状态」发生翻转时触发一次，
 * 修饰键连发、重复按下同一键都不会反复触发。
 */

const MODIFIER_KEYS = new Set(["Shift", "Control"]);

function createModifierState(onChange = () => {}) {
	const held = new Set();

	const update = (mutate) => {
		const before = held.size > 0;
		mutate();
		const after = held.size > 0;
		if (before !== after) onChange(after);
	};

	return {
		isActive: () => held.size > 0,

		/** 返回该键是不是修饰键。 */
		keyDown(key) {
			if (!MODIFIER_KEYS.has(key)) return false;
			update(() => held.add(key));
			return true;
		},

		/** 返回该键是不是修饰键。 */
		keyUp(key) {
			if (!MODIFIER_KEYS.has(key)) return false;
			update(() => held.delete(key));
			return true;
		},

		/** 指针进入面板时用鼠标事件里的修饰键状态补齐（进入前已经按住的情况）。 */
		sync(sample) {
			update(() => {
				if (sample?.shiftKey) held.add("Shift");
				if (sample?.ctrlKey) held.add("Control");
			});
		},

		reset() {
			update(() => held.clear());
		},
	};
}

module.exports = { createModifierState, MODIFIER_KEYS };
};
__modules["./src/ui/options-dom.js"] = function (module, exports, __require) {
const { parseParameterOptions } = __require("./src/format/parameters.js");
const { getActivePlugin } = __require("./src/state.js");
const { t } = __require("./src/i18n/index.js");
const { createModifierState } = __require("./src/ui/panel-modifiers.js");

/**
 * 「参数 ▾」药丸 + 选项悬浮面板的 DOM。
 * 编辑器里的 Widget 和阅读视图的后期渲染共用同一份结构，样式与交互只维护一次。
 *
 * 注释直接排在选项行下方（行内），悬停某一行时展开该行；指针停在面板上时
 * 按住 Shift 或 Ctrl 展开全部注释。修饰键要从编辑器手里抢过来：只要指针在
 * 面板内，就在 window 捕获阶段拦下键盘和 Ctrl+滚轮，避免 Shift 拖选、
 * Ctrl+滚轮缩放之类的操作落到背后的笔记上；指针离开面板就摘掉监听。
 *
 * 面板是模块级单例：同一时刻只可能有一个面板可见，而阅读视图的 DOM 由 Obsidian
 * 直接管理、没有销毁钩子。如果每个折叠各建一个挂在 body 上的面板，笔记重新渲染时
 * 那些面板会留在 body、window 监听器也会跟着累积。单例把监听器数量压成固定几个。
 */

let panelElement = null;
let closeTimer = null;
let panelOwner = null;
let modifierState = null;

const cancelClose = () => {
	if (closeTimer) window.clearTimeout(closeTimer);
	closeTimer = null;
};

function closePanel() {
	cancelClose();
	stopWatchingModifiers();
	if (panelElement) panelElement.remove();
	panelOwner = null;
}

function scheduleClose() {
	cancelClose();
	closeTimer = window.setTimeout(closePanel, 180);
}

function onWindowScroll(event) {
	if (panelElement && !panelElement.contains(event.target)) closePanel();
}

function createOptionRow(option) {
	const row = document.createElement("span");
	row.className = "inline-code-fold-option";
	row.setAttribute("role", "listitem");
	row.setAttribute("tabindex", "0");
	row.title = t("options.copyHint");
	// 悬停面板里右键某个选项 = 直接复制它的值，不再弹二级菜单
	row.addEventListener("contextmenu", (event) => {
		event.preventDefault();
		event.stopPropagation();
		getActivePlugin()?.copyOption?.(option);
	});

	const value = document.createElement("span");
	value.className = "inline-code-fold-option-value";
	value.textContent = option.value;
	row.appendChild(value);

	// 没有注释就不建节点：不再悬停弹「暂无注释」占位
	if (option.comment) {
		const comment = document.createElement("span");
		comment.className = "inline-code-fold-option-comment";
		comment.textContent = option.comment;
		row.appendChild(comment);
	}

	return row;
}

/* ---------- 修饰键显示全部注释 ---------- */

function swallowEvent(event) {
	event.preventDefault();
	event.stopImmediatePropagation();
}

function onPanelKeyDown(event) {
	if (!modifierState) return;
	modifierState.keyDown(event.key);
	if (modifierState.isActive()) swallowEvent(event);
}

function onPanelKeyUp(event) {
	if (!modifierState) return;
	const wasActive = modifierState.isActive();
	modifierState.keyUp(event.key);
	if (wasActive) swallowEvent(event);
}

function onPanelWheel(event) {
	if (!modifierState || !modifierState.isActive() || !panelElement) return;
	event.preventDefault();
	event.stopPropagation();
	// 拦下 Ctrl+滚轮（缩放）与 Shift+滚轮（横向滚动），改成滚动面板自身
	const unit =
		event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? panelElement.clientHeight : 1;
	panelElement.scrollTop += (event.deltaY || event.deltaX) * unit;
}

// 窗口失焦时收不到 keyup，只清状态不摘监听：指针还在面板里，回来后按修饰键仍可生效
function onWindowBlur() {
	if (modifierState) modifierState.reset();
}

function startWatchingModifiers(sample) {
	if (!modifierState) {
		modifierState = createModifierState((active) => {
			if (panelElement) panelElement.classList.toggle("is-show-all", active);
		});
	}
	window.addEventListener("keydown", onPanelKeyDown, true);
	window.addEventListener("keyup", onPanelKeyUp, true);
	window.addEventListener("wheel", onPanelWheel, { capture: true, passive: false });
	window.addEventListener("blur", onWindowBlur);
	if (sample) modifierState.sync(sample);
}

function stopWatchingModifiers() {
	if (modifierState) modifierState.reset();
	window.removeEventListener("keydown", onPanelKeyDown, true);
	window.removeEventListener("keyup", onPanelKeyUp, true);
	window.removeEventListener("wheel", onPanelWheel, true);
	window.removeEventListener("blur", onWindowBlur);
}

function ensurePanel() {
	if (panelElement) return panelElement;

	panelElement = document.createElement("span");
	panelElement.className = "inline-code-fold-options-panel";
	panelElement.setAttribute("role", "list");
	panelElement.addEventListener("mouseenter", (event) => {
		cancelClose();
		startWatchingModifiers(event);
	});
	panelElement.addEventListener("mouseleave", () => {
		scheduleClose();
		stopWatchingModifiers();
	});
	panelElement.addEventListener("focusout", scheduleClose);
	panelElement.addEventListener("keydown", (event) => {
		if (event.key === "Escape") closePanel();
	});
	window.addEventListener("resize", closePanel);
	window.addEventListener("scroll", onWindowScroll, true);
	return panelElement;
}

function showPanel(owner, region) {
	// 上一任挂载点已经被重新渲染掉了，先收掉，避免面板停在失效位置
	if (panelOwner && panelOwner !== owner && !panelOwner.isConnected) closePanel();
	cancelClose();

	const panel = ensurePanel();
	if (panelOwner !== owner) {
		while (panel.firstChild) panel.removeChild(panel.firstChild);
		for (const option of parseParameterOptions(region.expression)) {
			panel.appendChild(createOptionRow(option));
		}
		panelOwner = owner;
	}
	if (!panel.isConnected) document.body.appendChild(panel);

	const rect = owner.getBoundingClientRect();
	const panelRect = panel.getBoundingClientRect();
	panel.style.left = `${Math.max(8, Math.min(rect.left, window.innerWidth - panelRect.width - 8))}px`;
	panel.style.top = `${Math.max(8, rect.bottom + panelRect.height + 8 > window.innerHeight ? rect.top - panelRect.height - 6 : rect.bottom + 6)}px`;
}

/**
 * 插件卸载时调用：收掉挂在 body 上的面板，并摘掉 window 监听器。
 * 面板是模块级单例，不主动撤销的话，卸载后它仍会留在 DOM 里，
 * 那两个 window 监听也会一直指着已经作废的模块实例。
 */
function teardownOptionsPopup() {
	closePanel();
	window.removeEventListener("resize", closePanel);
	window.removeEventListener("scroll", onWindowScroll, true);
	panelElement = null;
	modifierState = null;
}

function createOptionsElement(region, { hint = t("a11y.optionsEditor", { label: region.label }) } = {}) {
	const root = document.createElement("span");
	root.className = "inline-code-fold-options";

	const label = document.createElement("span");
	label.className = "inline-code-fold-label inline-code-fold-label--options";
	label.setAttribute("data-inline-code-fold-id", region.id);
	label.setAttribute("tabindex", "0");
	label.setAttribute("aria-label", hint);
	label.textContent = `${region.label} ▾`;
	root.appendChild(label);

	const open = () => showPanel(root, region);
	root.addEventListener("mouseenter", open);
	root.addEventListener("mouseleave", scheduleClose);
	root.addEventListener("focusin", open);
	root.addEventListener("focusout", scheduleClose);
	root.addEventListener("keydown", (event) => {
		if (event.key === "Escape") closePanel();
	});
	root.cleanupOptionsPopup = () => {
		if (panelOwner === root) closePanel();
	};
	return root;
}

module.exports = { createOptionsElement, teardownOptionsPopup };
};
__modules["./src/ui/options-widget.js"] = function (module, exports, __require) {
const { WidgetType } = require("@codemirror/view");
const { createOptionsElement } = __require("./src/ui/options-dom.js");
const { getActivePlugin } = __require("./src/state.js");

/**
 * 「选项悬浮弹窗」显示方式用的内联组件。
 * DOM 本身由 options-dom 提供，编辑器与阅读视图共用。
 */
class ParameterOptionsWidget extends WidgetType {
	constructor(region) {
		super();
		this.region = region;
	}

	eq(other) {
		return (
			this.region.id === other.region.id &&
			this.region.label === other.region.label &&
			this.region.expression === other.region.expression
		);
	}

	toDOM(view) {
		const dom = createOptionsElement(this.region);
		// 直接在药丸 DOM 上监听右键：不依赖 CodeMirror 的事件分发，
		// 也能在冒泡到 Obsidian 编辑器右键菜单之前把事件拦下来。
		dom.addEventListener("contextmenu", (event) => {
			const plugin = getActivePlugin();
			if (!plugin) return;
			event.preventDefault();
			event.stopPropagation();
			plugin.showRegionMenu(event, view, this.region.id);
		});
		return dom;
	}

	destroy(dom) {
		dom.cleanupOptionsPopup?.();
	}

	ignoreEvent() {
		return false;
	}
}

module.exports = { ParameterOptionsWidget };
};
__modules["./src/editor/sync.js"] = function (module, exports, __require) {
/**
 * 编辑视图里展开普通折叠后，用户可以直接改露出来的原文。
 * 这里负责把 region 上的 label / expression 按新的文本同步，
 * 以及重算保存记录需要的 occurrence，纯函数便于单测。
 */

function refreshRegionFromText(region, text) {
	const label = text.slice(region.labelFrom, region.labelTo);
	const expression = text.slice(region.labelFrom, region.bracketTo);
	if (region.label === label && region.expression === expression) return region;
	return { ...region, label, expression };
}

/** 统计 expression 在 position 之前精确出现了几次（用于消除重复内容歧义）。 */
function countOccurrencesBefore(text, expression, position) {
	if (!expression) return 0;
	let occurrence = 0;
	let found = text.indexOf(expression);
	while (found >= 0 && found < position) {
		occurrence += 1;
		found = text.indexOf(expression, found + expression.length);
	}
	return occurrence;
}

module.exports = { refreshRegionFromText, countOccurrencesBefore };
};
__modules["./src/editor/decorations.js"] = function (module, exports, __require) {
const { StateEffect, StateField } = require("@codemirror/state");
const { Decoration, EditorView } = require("@codemirror/view");
const { parseParameterOptions } = __require("./src/format/parameters.js");
const { ParameterOptionsWidget } = __require("./src/ui/options-widget.js");
const { getActivePlugin, setContextRegionId, getContextRegionId } = __require("./src/state.js");
const { refreshRegionFromText } = __require("./src/editor/sync.js");
const { t } = __require("./src/i18n/index.js");

/**
 * CodeMirror 侧的折叠状态：一份 region 列表 + 展开集合，派生出装饰。
 * region 的偏移量随文档变更自动 map，越界或坍缩的自动丢弃。
 */

const addRegionEffect = StateEffect.define({
	map: (region, changes) => ({
		...region,
		labelFrom: changes.mapPos(region.labelFrom, 1),
		labelTo: changes.mapPos(region.labelTo, -1),
		bracketFrom: changes.mapPos(region.bracketFrom, 1),
		bracketTo: changes.mapPos(region.bracketTo, -1),
	}),
});

const toggleRegionEffect = StateEffect.define();
const removeRegionEffect = StateEffect.define();
const restoreRegionsEffect = StateEffect.define();
const setRegionDisplayModeEffect = StateEffect.define();

function createDecorations(regions, expandedRegionIds) {
	const ranges = [];

	for (const region of regions) {
		if (region.labelTo <= region.labelFrom || region.bracketTo <= region.bracketFrom) {
			continue;
		}

		const expanded = expandedRegionIds.has(region.id);
		const options = parseParameterOptions(region.expression);
		if (region.displayMode === "options" && options.length) {
			// 药丸只负责展示与悬浮，不参与展开/收起；整个表达式都替换成药丸。
			ranges.push(
				Decoration.replace({
					inclusive: false,
					widget: new ParameterOptionsWidget(region),
				}).range(
					region.labelFrom,
					region.bracketTo,
				),
			);
			continue;
		}

		ranges.push(
			Decoration.mark({
				class: "inline-code-fold-label",
				attributes: {
					"data-inline-code-fold-id": region.id,
					title: t("a11y.toggle", { label: region.label }),
				},
			}).range(region.labelFrom, region.labelTo),
		);

		if (!expanded) {
			ranges.push(
				Decoration.replace({ inclusive: false }).range(region.bracketFrom, region.bracketTo),
			);
		}
	}

	return Decoration.set(ranges, true);
}

const parameterFoldField = StateField.define({
	create: () => ({
		regions: [],
		expanded: new Set(),
		decorations: Decoration.none,
	}),
	update: (value, transaction) => {
		let regions = value.regions;
		const expanded = new Set(value.expanded);
		let changed = transaction.docChanged;

		if (transaction.docChanged) {
			const text = transaction.newDoc.toString();
			regions = regions
				.map((region) => ({
					...region,
					labelFrom: transaction.changes.mapPos(region.labelFrom, 1),
					labelTo: transaction.changes.mapPos(region.labelTo, -1),
					bracketFrom: transaction.changes.mapPos(region.bracketFrom, 1),
					bracketTo: transaction.changes.mapPos(region.bracketTo, -1),
				}))
				.filter(
					(region) =>
						region.labelTo > region.labelFrom &&
						region.bracketFrom >= region.labelTo &&
						region.bracketTo > region.bracketFrom,
				)
				// 展开状态下原文可直接编辑：把新文本同步回 region，
				// 右侧的复制、切换显示方式、保存记录才不会停在旧内容上。
				.map((region) => refreshRegionFromText(region, text));
		}

		for (const effect of transaction.effects) {
			if (effect.is(restoreRegionsEffect)) {
				regions = effect.value.regions;
				expanded.clear();
				for (const regionId of effect.value.expandedIds) expanded.add(regionId);
				changed = true;
				continue;
			}

			if (effect.is(addRegionEffect)) {
				regions = [
					...regions.filter((region) => region.id !== effect.value.id),
					effect.value,
				];
				changed = true;
				continue;
			}

			if (effect.is(toggleRegionEffect)) {
				const regionId = effect.value;
				const target = regions.find((region) => region.id === regionId);
				// 选项药丸没有展开态，不允许被批量命令或旧状态卷进展开集合
				if (target && target.displayMode !== "options") {
					if (expanded.has(regionId)) expanded.delete(regionId);
					else expanded.add(regionId);
					changed = true;
				}
				continue;
			}

			if (effect.is(removeRegionEffect)) {
				const regionId = effect.value;
				regions = regions.filter((region) => region.id !== regionId);
				expanded.delete(regionId);
				changed = true;
				continue;
			}

			if (effect.is(setRegionDisplayModeEffect)) {
				regions = regions.map((region) =>
					region.id === effect.value.regionId
						? { ...region, displayMode: effect.value.displayMode }
						: region,
				);
				if (effect.value.displayMode === "options") {
					expanded.delete(effect.value.regionId);
				}
				changed = true;
			}
		}

		if (!changed) return value;
		return {
			regions,
			expanded,
			decorations: createDecorations(regions, expanded),
		};
	},
	provide: (field) =>
		EditorView.decorations.compute([field], (state) =>
			state.field(field).decorations,
		),
});

/**
 * 标签上的鼠标交互：右键出菜单，左键点按展开/收起。
 * 为了让点击落在标签上而不是移动光标，mousedown 阶段就阻止默认行为。
 */
const labelClickHandler = EditorView.domEventHandlers({
	contextmenu: (event, view) => {
		const target = event.target;
		if (!(target instanceof Element)) return false;
		const label = target.closest(".inline-code-fold-label");
		setContextRegionId(label?.getAttribute("data-inline-code-fold-id") || null);
		const regionId = getContextRegionId();
		const plugin = getActivePlugin();
		if (regionId && plugin) {
			event.preventDefault();
			plugin.showRegionMenu(event, view, regionId);
			setContextRegionId(null);
			return true;
		}
		return false;
	},
	mousedown: (event) => {
		const target = event.target;
		if (!(target instanceof Element)) return false;
		if (!target.closest(".inline-code-fold-label")) return false;
		if (event.button !== 0) return false;
		event.preventDefault();
		return true;
	},
	click: (event, view) => {
		const target = event.target;
		if (!(target instanceof Element)) return false;
		const label = target.closest(".inline-code-fold-label");
		if (!label) return false;

		const regionId = label.getAttribute("data-inline-code-fold-id");
		if (!regionId) return false;
		const field = view.state.field(parameterFoldField, false);
		const region = field?.regions.find((item) => item.id === regionId);
		if (!region) return false;
		// 与 createDecorations 保持一致：只有真的渲染成药丸时才拦住左键
		const isOptionsPill =
			Boolean(label.closest(".inline-code-fold-options")) ||
			(region.displayMode === "options" && parseParameterOptions(region.expression).length > 0);
		// 药丸只做展示和悬浮，左键点击不展开也不收起；编辑走右键菜单。
		if (isOptionsPill) {
			event.preventDefault();
			return true;
		}
		const willExpand = !field?.expanded.has(regionId);
		event.preventDefault();
		view.dispatch({ effects: toggleRegionEffect.of(regionId) });
		getActivePlugin()?.setRegionExpanded(region.filePath, regionId, willExpand);
		return true;
	},
});

module.exports = {
	addRegionEffect,
	toggleRegionEffect,
	removeRegionEffect,
	restoreRegionsEffect,
	setRegionDisplayModeEffect,
	createDecorations,
	parameterFoldField,
	labelClickHandler,
};
};
__modules["./src/editor/blocks.js"] = function (module, exports, __require) {
/**
 * 代码围栏（``` / ~~~）的扫描。所有位置都基于编辑器偏移量。
 */

function listCodeBlocks(editor) {
	const blocks = [];
	let opening = null;

	for (let lineNumber = 0; lineNumber < editor.lineCount(); lineNumber += 1) {
		const line = editor.getLine(lineNumber);
		if (!opening) {
			const match = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
			if (!match) continue;
			opening = {
				openingLine: lineNumber,
				character: match[1][0],
				length: match[1].length,
				language: match[2].trim().split(/\s+/, 1)[0] || "",
			};
			continue;
		}

		const trimmed = line.trimStart();
		let count = 0;
		while (trimmed[count] === opening.character) count += 1;
		const closes = count >= opening.length && trimmed.slice(count).trim().length === 0;
		if (!closes) continue;

		blocks.push({
			...opening,
			index: blocks.length,
			closingLine: lineNumber,
			contentFrom: editor.posToOffset({ line: opening.openingLine + 1, ch: 0 }),
			contentTo: editor.posToOffset({ line: lineNumber, ch: 0 }),
		});
		opening = null;
	}

	if (opening) {
		const contentLine = opening.openingLine + 1;
		blocks.push({
			...opening,
			index: blocks.length,
			closingLine: editor.lineCount(),
			contentFrom:
				contentLine < editor.lineCount()
					? editor.posToOffset({ line: contentLine, ch: 0 })
					: editor.getValue().length,
			contentTo: editor.getValue().length,
		});
	}

	return blocks;
}

function findBlockForRange(blocks, from, to) {
	return blocks.find((block) => from >= block.contentFrom && to <= block.contentTo) || null;
}

function findContainingCodeBlock(editor, fromLine, toLine) {
	let opening = null;

	for (let lineNumber = 0; lineNumber < editor.lineCount(); lineNumber += 1) {
		const line = editor.getLine(lineNumber);

		if (!opening) {
			const match = line.match(/^ {0,3}(`{3,}|~{3,})/);
			if (match) {
				opening = {
					line: lineNumber,
					character: match[1][0],
					length: match[1].length,
				};
			}
			continue;
		}

		const text = line.trimStart();
		let count = 0;
		while (text[count] === opening.character) count += 1;
		const closes = count >= opening.length && text.slice(count).trim().length === 0;
		if (!closes) continue;

		if (opening.line < fromLine && lineNumber > toLine) return opening;
		opening = null;
	}

	return opening && opening.line < fromLine ? opening : null;
}

module.exports = { listCodeBlocks, findBlockForRange, findContainingCodeBlock };
};
__modules["./src/editor/bulk.js"] = function (module, exports, __require) {
/**
 * 「全部展开 / 全部收起」的纯逻辑：算出哪些折叠需要切换。
 *
 * 只返回状态与目标不一致的那几条，已经处于目标状态的不重复派发，
 * 免得一次点击里塞进没有意义的 effect。真正派发与持久化留给调用方。
 */
function regionsToToggle(regions, expandedIds, target) {
	if (!Array.isArray(regions)) return [];
	const expanded = expandedIds instanceof Set ? expandedIds : new Set(expandedIds || []);
	return regions.filter((region) => expanded.has(region.id) !== target);
}

module.exports = { regionsToToggle };
};
__modules["./src/editor/selection.js"] = function (module, exports, __require) {
const { findContainingCodeBlock } = __require("./src/editor/blocks.js");

/**
 * 把「用户选中的一段 参数[内容]」解析成可装饰的区间。
 * 只有完全位于同一个代码块内、且方括号配平的选区才会被接受。
 */
function parseSelectedParameter(editor) {
	if (!editor.somethingSelected()) return null;

	const selectionFrom = editor.getCursor("from");
	const selectionTo = editor.getCursor("to");
	if (!findContainingCodeBlock(editor, selectionFrom.line, selectionTo.line)) return null;

	const selectedText = editor.getSelection();

	const leadingWhitespace = selectedText.length - selectedText.trimStart().length;
	const expression = selectedText.trim();
	const bracketFromInExpression = expression.indexOf("[");
	if (bracketFromInExpression <= 0) return null;

	let depth = 0;
	let bracketToInExpression = -1;
	for (let index = bracketFromInExpression; index < expression.length; index += 1) {
		if (expression[index] === "[") depth += 1;
		if (expression[index] === "]") depth -= 1;
		if (depth === 0) {
			bracketToInExpression = index + 1;
			break;
		}
	}

	if (depth !== 0 || bracketToInExpression !== expression.length) return null;
	const label = expression.slice(0, bracketFromInExpression).trimEnd();
	if (!label || /[\r\n]/.test(label)) return null;

	const selectionOffset = editor.posToOffset(selectionFrom) + leadingWhitespace;
	const labelFrom = selectionOffset;
	const labelTo = selectionOffset + label.length;
	const bracketFrom = selectionOffset + bracketFromInExpression;
	const bracketTo = selectionOffset + expression.length;

	return {
		label,
		expression,
		labelFrom,
		labelTo,
		bracketFrom,
		bracketTo,
	};
}

module.exports = { parseSelectedParameter };
};
__modules["./src/util/text.js"] = function (module, exports, __require) {
/**
 * 折叠位置锚点用到的文本归一化与相似度工具。
 */

function normalizeContext(text) {
	return text.replace(/\s+/g, " ").trim();
}

function commonPrefixLength(left, right) {
	const limit = Math.min(left.length, right.length);
	let length = 0;
	while (length < limit && left[length] === right[length]) length += 1;
	return length;
}

function commonSuffixLength(left, right) {
	const limit = Math.min(left.length, right.length);
	let length = 0;
	while (
		length < limit &&
		left[left.length - 1 - length] === right[right.length - 1 - length]
	) {
		length += 1;
	}
	return length;
}

module.exports = { normalizeContext, commonPrefixLength, commonSuffixLength };
};
__modules["./src/editor/anchor.js"] = function (module, exports, __require) {
const { listCodeBlocks, findBlockForRange } = __require("./src/editor/blocks.js");
const { normalizeContext } = __require("./src/util/text.js");

const ANCHOR_CONTEXT_LENGTH = 64;

function hasUsefulAnchor(anchor) {
	return Boolean(
		anchor &&
			(anchor.language ||
				(Number.isInteger(anchor.blockIndex) && anchor.blockIndex >= 0) ||
				Number.isInteger(anchor.lineHint) ||
				anchor.prefix ||
				anchor.suffix),
	);
}

/**
 * 记录一个折叠位置周围的稳定特征，供下次打开笔记时重新定位。
 */
function buildAnchor(editor, region, blocks = listCodeBlocks(editor)) {
	const text = editor.getValue();
	const block = findBlockForRange(blocks, region.labelFrom, region.bracketTo);
	const lineHint = editor.offsetToPos(region.labelFrom).line;
	const lowerBound = block?.contentFrom ?? 0;
	const upperBound = block?.contentTo ?? text.length;
	return {
		label: region.label,
		language: block?.language || "",
		blockIndex: block?.index ?? -1,
		lineHint,
		prefix: normalizeContext(
			text.slice(Math.max(lowerBound, region.labelFrom - ANCHOR_CONTEXT_LENGTH), region.labelFrom),
		),
		suffix: normalizeContext(
			text.slice(region.bracketTo, Math.min(upperBound, region.bracketTo + ANCHOR_CONTEXT_LENGTH)),
		),
	};
}

module.exports = { ANCHOR_CONTEXT_LENGTH, hasUsefulAnchor, buildAnchor };
};
__modules["./src/editor/recover.js"] = function (module, exports, __require) {
const { findBlockForRange } = __require("./src/editor/blocks.js");
const { ANCHOR_CONTEXT_LENGTH, hasUsefulAnchor } = __require("./src/editor/anchor.js");
const {
	normalizeContext,
	commonPrefixLength,
	commonSuffixLength,
} = __require("./src/util/text.js");

/**
 * 在笔记被改动之后，为一条历史记录重新找到对应的文本位置。
 *
 * 策略：先按完整表达式精确匹配；找不到时退化为「标签 + 配平方括号」，
 * 再用锚点打分。命中多个候选且分差不够大时宁可放弃，也不猜。
 */

function findBalancedExpressionEnd(text, bracketFrom, limit) {
	let depth = 0;
	for (let index = bracketFrom; index < limit; index += 1) {
		if (text[index] === "[") depth += 1;
		if (text[index] === "]") depth -= 1;
		if (depth === 0) return index + 1;
	}
	return -1;
}

function collectRecordCandidates(editor, record, blocks) {
	const text = editor.getValue();
	const exact = [];
	let searchFrom = 0;
	while (record.expression && searchFrom <= text.length) {
		const position = text.indexOf(record.expression, searchFrom);
		if (position < 0) break;
		const block = findBlockForRange(blocks, position, position + record.expression.length);
		if (block) {
			exact.push({
				position,
				expression: record.expression,
				label: record.anchor?.label || record.expression.slice(0, record.expression.indexOf("[")).trimEnd(),
				block,
				exact: true,
			});
		}
		searchFrom = position + Math.max(record.expression.length, 1);
	}

	if (exact.length) return exact;

	const label = record.anchor?.label || record.expression?.slice(0, record.expression.indexOf("[")).trimEnd();
	if (!label) return [];
	const token = `${label}[`;
	const fallback = [];
	for (const block of blocks) {
		let position = text.indexOf(token, block.contentFrom);
		while (position >= 0 && position < block.contentTo) {
			const bracketFrom = position + label.length;
			const end = findBalancedExpressionEnd(text, bracketFrom, block.contentTo);
			if (end > bracketFrom) {
				fallback.push({
					position,
					expression: text.slice(position, end),
					label,
					block,
					exact: false,
				});
			}
			position = text.indexOf(token, Math.max(position + token.length, end));
		}
	}
	return fallback;
}

function scoreCandidate(editor, record, candidate) {
	let score = candidate.exact ? 100 : 0;
	const anchor = record.anchor || {};
	const text = editor.getValue();
	const line = editor.offsetToPos(candidate.position).line;

	if (anchor.language && anchor.language === candidate.block.language) score += 18;
	if (Number.isInteger(anchor.blockIndex) && anchor.blockIndex === candidate.block.index) score += 12;
	if (Number.isInteger(anchor.lineHint)) {
		score += Math.max(0, 18 - Math.min(18, Math.abs(anchor.lineHint - line)));
	}

	const prefix = normalizeContext(
		text.slice(
			Math.max(candidate.block.contentFrom, candidate.position - ANCHOR_CONTEXT_LENGTH),
			candidate.position,
		),
	);
	const suffix = normalizeContext(
		text.slice(
			candidate.position + candidate.expression.length,
			Math.min(
				candidate.block.contentTo,
				candidate.position + candidate.expression.length + ANCHOR_CONTEXT_LENGTH,
			),
		),
	);
	if (anchor.prefix) {
		score += (commonSuffixLength(anchor.prefix, prefix) / Math.max(anchor.prefix.length, 1)) * 25;
	}
	if (anchor.suffix) {
		score += (commonPrefixLength(anchor.suffix, suffix) / Math.max(anchor.suffix.length, 1)) * 25;
	}
	return score;
}

function selectRecordCandidate(editor, record, blocks) {
	const candidates = collectRecordCandidates(editor, record, blocks);
	if (!candidates.length) return null;
	const ranked = candidates
		.map((candidate) => ({ candidate, score: scoreCandidate(editor, record, candidate) }))
		.sort((left, right) => right.score - left.score);

	if (ranked.length === 1) {
		if (!ranked[0].candidate.exact && ranked[0].score < 28) return null;
		return ranked[0].candidate;
	}

	const margin = ranked[0].score - ranked[1].score;
	if (ranked[0].candidate.exact && !hasUsefulAnchor(record.anchor)) {
		return candidates[record.occurrence] || ranked[0].candidate;
	}
	if (margin < 8) return null;
	if (!ranked[0].candidate.exact && ranked[0].score < 40) return null;
	return ranked[0].candidate;
}

module.exports = {
	findBalancedExpressionEnd,
	collectRecordCandidates,
	scoreCandidate,
	selectRecordCandidate,
};
};
__modules["./src/util/id.js"] = function (module, exports, __require) {
function createRegionId() {
	const uuid = globalThis.crypto?.randomUUID?.();
	if (uuid) return `parameter-fold-${uuid}`;
	return `parameter-fold-${Date.now().toString(36)}-${Math.random()
		.toString(36)
		.slice(2, 12)}`;
}

module.exports = { createRegionId };
};
__modules["./src/ui/setup-modal.js"] = function (module, exports, __require) {
const { Modal, Notice } = require("obsidian");
const { parseParameterOptions, serializeParameterOptions } = __require("./src/format/parameters.js");
const { t } = __require("./src/i18n/index.js");

/**
 * 参数选项编辑器：名称 + 若干「选项 / 注释」行，保存时序列化成折叠表达式。
 */
class ParameterSetupModal extends Modal {
	constructor(app, initial, onSave) {
		super(app);
		this.initial = initial;
		this.onSave = onSave;
	}

	onOpen() {
		const content = this.contentEl;
		content.replaceChildren();
		content.classList.add("parameter-setup");
		const append = (parent, tag, text, className) => {
			const element = document.createElement(tag);
			if (text) element.textContent = text;
			if (className) element.className = className;
			parent.appendChild(element);
			return element;
		};
		append(content, "h2", this.initial ? t("modal.titleEdit") : t("modal.titleInsert"));
		append(content, "p", t("modal.intro"));
		const nameLabel = append(content, "label", t("modal.name"));
		const name = append(nameLabel, "input");
		name.type = "text";
		name.placeholder = t("modal.namePlaceholder");
		name.value = this.initial?.label || "";
		append(content, "h3", t("modal.optionsHeading"));
		const list = append(content, "div");
		const rows = [];
		const addRow = (option = { value: "", comment: "" }) => {
			const row = append(list, "div", "", "parameter-setup-row");
			const valueLabel = append(row, "label", t("modal.value"));
			const value = append(valueLabel, "input");
			value.type = "text";
			value.placeholder = t("modal.valuePlaceholder");
			value.value = option.value;
			const commentLabel = append(row, "label", t("modal.comment"));
			const comment = append(commentLabel, "input");
			comment.type = "text";
			comment.placeholder = t("modal.commentPlaceholder");
			comment.value = option.comment;
			const remove = append(row, "button", t("modal.removeRow"));
			remove.type = "button";
			const entry = { row, value, comment };
			rows.push(entry);
			remove.addEventListener("click", () => {
				rows.splice(rows.indexOf(entry), 1);
				row.remove();
			});
		};
		const options = this.initial ? parseParameterOptions(this.initial.expression) : [];
		for (const option of options.length ? options : [{ value: "", comment: "" }]) addRow(option);
		const add = append(content, "button", t("modal.addRow"));
		add.type = "button";
		add.addEventListener("click", () => addRow());
		append(content, "p", t("modal.hint"));
		const actions = append(content, "div", "", "parameter-setup-actions");
		const cancel = append(actions, "button", t("modal.cancel"));
		cancel.addEventListener("click", () => this.close());
		const save = append(
			actions,
			"button",
			this.initial ? t("modal.saveEdit") : t("modal.saveInsert"),
			"mod-cta",
		);
		save.addEventListener("click", async () => {
			try {
				const expression = serializeParameterOptions(name.value, rows.map((entry) => ({
					value: entry.value.value, comment: entry.comment.value,
				})));
				save.disabled = true;
				await this.onSave(expression, name.value.trim());
				this.close();
			} catch (error) {
				new Notice(error.message || t("notice.saveFailed"));
				save.disabled = false;
			}
		});
		name.focus();
	}

	onClose() {
		this.contentEl.replaceChildren();
	}
}

module.exports = { ParameterSetupModal };
};
__modules["./src/settings/overview.js"] = function (module, exports, __require) {
/**
 * 折叠总览：把 data.json 里的记录摊平成「按笔记分组」的列表，并可按键词过滤。
 *
 * 纯函数，不碰 Obsidian API——文件是否存在由调用方用 fileExists 判断，
 * 这样分组、排序、失效识别、搜索都能单独测。
 */

const PREVIEW_LENGTH = 42;

function labelOf(record) {
	if (record.anchor?.label) return record.anchor.label;
	const expression = record.expression || "";
	const bracketFrom = expression.indexOf("[");
	return bracketFrom > 0 ? expression.slice(0, bracketFrom).trimEnd() : expression;
}

function previewOf(record) {
	const expression = record.expression || "";
	const bracketFrom = expression.indexOf("[");
	if (bracketFrom < 0) return "";
	const content = expression.slice(bracketFrom + 1, expression.endsWith("]") ? -1 : undefined);
	const firstLine = content
		.split("\n")
		.map((line) => line.trim())
		.filter(Boolean)[0] || "";
	const text = firstLine || content.trim();
	return text.length > PREVIEW_LENGTH ? text.slice(0, PREVIEW_LENGTH) + "…" : text;
}

function normalizeQuery(query) {
	return String(query || "").trim().toLowerCase();
}

function includes(haystack, needle) {
	return String(haystack || "").toLowerCase().includes(needle);
}

/**
 * 过滤规则：
 * - 笔记路径命中 → 这篇笔记下的折叠全部保留（想找某篇笔记时更顺手）
 * - 否则只保留标签或选项预览命中的记录
 */
function buildOverview(savedData, fileExists, query = "") {
	const needle = normalizeQuery(query);
	const groups = [];
	const stale = [];
	const foldsByFile = savedData?.foldsByFile || {};
	let allTotal = 0;

	for (const [path, records] of Object.entries(foldsByFile)) {
		if (!Array.isArray(records) || !records.length) continue;

		if (!fileExists(path)) {
			if (!needle || includes(path, needle)) {
				stale.push({ path, count: records.length });
			}
			continue;
		}

		allTotal += records.length;

		const pathMatches = needle && includes(path, needle);
		const matched = records
			.map((record) => ({
				id: record.id,
				label: labelOf(record),
				preview: previewOf(record),
				displayMode: record.displayMode === "options" ? "options" : "standard",
				expanded: Boolean(record.expanded),
			}))
			.filter((record) => !needle || pathMatches || includes(record.label, needle) || includes(record.preview, needle));

		if (!matched.length) continue;
		groups.push({ path, records: matched });
	}

	groups.sort((left, right) => left.path.localeCompare(right.path, "zh"));
	stale.sort((left, right) => left.path.localeCompare(right.path, "zh"));

	return {
		groups,
		stale,
		total: groups.reduce((sum, group) => sum + group.records.length, 0),
		allTotal,
		filtered: Boolean(needle),
	};
}

module.exports = { buildOverview, labelOf, previewOf, normalizeQuery, PREVIEW_LENGTH };
};
__modules["./src/ui/confirm-modal.js"] = function (module, exports, __require) {
const { Modal } = require("obsidian");
const { t } = __require("./src/i18n/index.js");

/**
 * 通用二次确认。只用于不可撤销的动作（例如清理失效记录），
 * 所以默认焦点落在「取消」，误触 Enter 不会直接执行。
 */
class ConfirmModal extends Modal {
	constructor(app, { title, body, confirmText, onConfirm }) {
		super(app);
		this.config = { title, body, confirmText, onConfirm };
	}

	onOpen() {
		const { title, body, confirmText, onConfirm } = this.config;
		const content = this.contentEl;
		content.replaceChildren();
		content.classList.add("parameter-confirm");

		content.createEl("h2", { text: title });
		content.createEl("p", { text: body });

		const actions = content.createDiv({ cls: "parameter-setup-actions" });
		const cancel = actions.createEl("button", { text: t("modal.cancel") });
		cancel.addEventListener("click", () => this.close());
		const confirm = actions.createEl("button", {
			text: confirmText || t("confirm.ok"),
			cls: "mod-warning",
		});
		confirm.addEventListener("click", () => {
			this.close();
			void onConfirm();
		});
		cancel.focus();
	}

	onClose() {
		this.contentEl.replaceChildren();
	}
}

module.exports = { ConfirmModal };
};
__modules["./src/ui/overview-modal.js"] = function (module, exports, __require) {
const { MarkdownView, Modal } = require("obsidian");
const { buildOverview } = __require("./src/settings/overview.js");
const { parameterFoldField, removeRegionEffect } = __require("./src/editor/decorations.js");
const { ConfirmModal } = __require("./src/ui/confirm-modal.js");
const { t } = __require("./src/i18n/index.js");

/**
 * 折叠总览：按笔记分组列出所有折叠，支持搜索、跳转、单条删除、清理失效记录。
 */
class FoldOverviewModal extends Modal {
	constructor(app, plugin) {
		super(app);
		this.plugin = plugin;
		this.query = "";
	}

	onOpen() {
		this.query = "";
		this.render();
	}

	onClose() {
		this.contentEl.replaceChildren();
	}

	/** 搜索框和结果分开构建：输入时只重画结果，输入框本身不重建，焦点不丢。 */
	render() {
		const { contentEl } = this;
		contentEl.replaceChildren();
		contentEl.addClass("inline-code-fold-overview");

		const header = contentEl.createDiv({ cls: "inline-code-fold-overview-header" });
		header.createEl("h2", { text: t("overview.title") });
		this.countEl = header.createEl("p", { cls: "setting-item-description" });

		const searchWrap = contentEl.createDiv({ cls: "inline-code-fold-overview-search" });
		const input = searchWrap.createEl("input", {
			type: "search",
			placeholder: t("overview.search"),
		});
		input.value = this.query;
		input.addEventListener("input", () => {
			this.query = input.value;
			this.renderResults();
		});
		input.addEventListener("keydown", (event) => {
			// 有搜索词时，Esc 先清空搜索，而不是直接关掉弹窗
			if (event.key === "Escape" && this.query) {
				event.stopPropagation();
				this.query = "";
				input.value = "";
				this.renderResults();
			}
		});

		this.resultsEl = contentEl.createDiv();
		this.renderResults();
		input.focus();
	}

	renderResults() {
		const overview = buildOverview(
			this.plugin.savedData,
			(path) => Boolean(this.app.vault.getAbstractFileByPath(path)),
			this.query,
		);

		this.countEl.textContent = overview.filtered
			? t("overview.summaryFiltered", {
					matched: overview.total,
					total: overview.allTotal,
					notes: overview.groups.length,
				})
			: t("overview.summary", { notes: overview.groups.length, count: overview.total });

		const container = this.resultsEl;
		container.replaceChildren();

		if (!overview.groups.length && !overview.stale.length) {
			container.createEl("p", {
				text: overview.filtered ? t("overview.emptyFiltered") : t("overview.empty"),
			});
			return;
		}

		for (const group of overview.groups) {
			const section = container.createDiv({ cls: "inline-code-fold-overview-group" });
			const title = section.createDiv({ cls: "inline-code-fold-overview-title" });

			const link = title.createEl("a", { text: group.path, cls: "inline-code-fold-overview-path" });
			link.addEventListener("click", () => {
				const file = this.app.vault.getAbstractFileByPath(group.path);
				if (!file) return;
				this.close();
				void this.app.workspace.getLeaf(false).openFile(file);
			});
			title.createSpan({
				text: `　${t("overview.countSuffix", { count: group.records.length })}`,
				cls: "setting-item-description",
			});

			const list = section.createDiv({ cls: "inline-code-fold-overview-list" });
			for (const record of group.records) {
				this.renderRecord(list, group.path, record);
			}
		}

		if (overview.stale.length) {
			const section = container.createDiv({ cls: "inline-code-fold-overview-group" });
			const title = section.createDiv({ cls: "inline-code-fold-overview-title" });
			title.createSpan({
				text: t("overview.staleTitle", { count: overview.stale.length }),
				cls: "inline-code-fold-overview-stale",
			});

			const list = section.createDiv({ cls: "inline-code-fold-overview-list" });
			for (const item of overview.stale) {
				const row = list.createDiv({ cls: "inline-code-fold-overview-row" });
				row.createSpan({ text: item.path, cls: "inline-code-fold-overview-label" });
				row.createSpan({
					text: `　${t("overview.countSuffix", { count: item.count })}`,
					cls: "setting-item-description",
				});
			}

			const actions = section.createDiv({ cls: "inline-code-fold-overview-actions" });
			const clean = actions.createEl("button", {
				text: t("overview.cleanStale", { count: overview.stale.length }),
			});
			clean.addEventListener("click", () => {
				// 一次删掉多篇笔记的记录且不可撤销，先确认再动手。
				new ConfirmModal(this.app, {
					title: t("overview.cleanStaleConfirmTitle"),
					body: t("overview.cleanStaleConfirmBody", { count: overview.stale.length }),
					confirmText: t("overview.cleanStaleConfirm"),
					onConfirm: async () => {
						for (const item of overview.stale) delete this.plugin.savedData.foldsByFile[item.path];
						await this.plugin.saveData(this.plugin.savedData);
						this.renderResults();
					},
				}).open();
			});
		}
	}

	renderRecord(list, path, record) {
		const row = list.createDiv({ cls: "inline-code-fold-overview-row" });

		row.createSpan({ text: record.label, cls: "inline-code-fold-overview-label" });
		if (record.preview) {
			row.createSpan({ text: record.preview, cls: "inline-code-fold-overview-preview" });
		}
		row.createSpan({
			text: record.displayMode === "options" ? t("overview.badgeOptions") : t("overview.badgeStandard"),
			cls: "inline-code-fold-overview-badge",
		});
		if (record.expanded) {
			row.createSpan({ text: t("overview.badgeExpanded"), cls: "inline-code-fold-overview-badge" });
		}

		const remove = row.createEl("button", {
			text: t("overview.remove"),
			cls: "inline-code-fold-overview-remove",
		});
		remove.addEventListener("click", async () => {
			await this.plugin.removeSavedRegion(path, record.id);
			this.detachFromOpenView(path, record.id);
			this.renderResults();
		});
	}

	/**
	 * 删掉记录的同时，把已经打开的编辑器里的装饰也摘掉。
	 * 同一篇笔记可能在多个分屏里各开一个标签页，所以要遍历所有 markdown leaf，
	 * 不能只看当前活动的那个。
	 */
	detachFromOpenView(path, regionId) {
		for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
			const view = leaf.view;
			if (!(view instanceof MarkdownView) || !view.file || view.file.path !== path) continue;
			const cm = view.editor?.cm;
			if (!cm) continue;
			const field = cm.state.field(parameterFoldField, false);
			if (!field?.regions.some((region) => region.id === regionId)) continue;
			cm.dispatch({ effects: removeRegionEffect.of(regionId) });
		}
	}
}

module.exports = FoldOverviewModal;
};
__modules["./src/ui/settings-tab.js"] = function (module, exports, __require) {
const { PluginSettingTab, Setting } = require("obsidian");
const FoldOverviewModal = __require("./src/ui/overview-modal.js");
const { t, applyLanguageSetting } = __require("./src/i18n/index.js");

/**
 * 设置页：两个行为开关、界面语言，外加折叠总览入口。
 */
class FoldSettingsTab extends PluginSettingTab {
	constructor(app, plugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display() {
		const { containerEl } = this;
		containerEl.empty();

		new Setting(containerEl)
			.setName(t("settings.defaultMode.name"))
			.setDesc(t("settings.defaultMode.desc"))
			.addDropdown((dropdown) =>
				dropdown
					.addOption("standard", t("settings.modeStandard"))
					.addOption("options", t("settings.modeOptions"))
					.setValue(this.plugin.settings.defaultDisplayMode)
					.onChange(async (value) => {
						this.plugin.settings.defaultDisplayMode = value;
						await this.plugin.saveSettings();
					}),
			);

		new Setting(containerEl)
			.setName(t("settings.reading.name"))
			.setDesc(t("settings.reading.desc"))
			.addToggle((toggle) =>
				toggle.setValue(this.plugin.settings.readingView).onChange(async (value) => {
					this.plugin.settings.readingView = value;
					await this.plugin.saveSettings();
				}),
			);

		new Setting(containerEl)
			.setName(t("settings.remember.name"))
			.setDesc(t("settings.remember.desc"))
			.addToggle((toggle) =>
				toggle.setValue(this.plugin.settings.rememberExpanded).onChange(async (value) => {
					this.plugin.settings.rememberExpanded = value;
					await this.plugin.saveSettings();
				}),
			);

		new Setting(containerEl)
			.setName(t("settings.overview.name"))
			.setDesc(t("settings.overview.desc"))
			.addButton((button) =>
				button.setButtonText(t("settings.overview.open")).onClick(() => {
					new FoldOverviewModal(this.app, this.plugin).open();
				}),
			);

		new Setting(containerEl)
			.setName(t("settings.language.name"))
			.setDesc(t("settings.language.desc"))
			.addDropdown((dropdown) =>
				dropdown
					.addOption("auto", t("settings.languageAuto"))
					.addOption("zh", t("settings.languageZh"))
					.addOption("en", t("settings.languageEn"))
					.setValue(this.plugin.settings.language)
					.onChange(async (value) => {
						this.plugin.settings.language = value;
						applyLanguageSetting(value);
						await this.plugin.saveSettings();
						// 立刻按新语言重画本页，让改动当场可见；命令与功能区名称要重载后才更新。
						this.display();
					}),
			);

		containerEl.createEl("p", {
			text: t("settings.privacy"),
			cls: "setting-item-description",
		});
	}
}

module.exports = FoldSettingsTab;
};
__modules["./src/settings/defaults.js"] = function (module, exports, __require) {
/**
 * 插件设置：只有开关类选项，没有需要调参的数值。
 * 设置和折叠记录存在同一个 data.json 里，多一个 settings 字段。
 */

const DEFAULT_SETTINGS = Object.freeze({
	defaultDisplayMode: "standard",
	readingView: true,
	language: "auto",
	rememberExpanded: true,
});

/** 界面语言：跟随 Obsidian，或固定为中文 / 英文。 */
const LANGUAGES = Object.freeze(["auto", "zh", "en"]);

function normalizeSettings(raw) {
	const source = raw && typeof raw === "object" ? raw : {};
	return {
		defaultDisplayMode: source.defaultDisplayMode === "options" ? "options" : "standard",
		readingView: source.readingView !== false,
		language: LANGUAGES.includes(source.language) ? source.language : "auto",
		// 默认开启：只有明确关掉才不记忆。老数据没有这个字段，也按开启处理。
		rememberExpanded: source.rememberExpanded !== false,
	};
}

module.exports = { DEFAULT_SETTINGS, LANGUAGES, normalizeSettings };
};
__modules["./src/editor/text-range.js"] = function (module, exports, __require) {
/**
 * 在「一组文本节点」上定位一个字符区间。
 *
 * 阅读视图里，代码块的文本被语法高亮拆成了很多个文本节点，
 * 一个跨了若干 token 的表达式无法只靠单个节点替换。
 * 这里只做纯计算：给定各节点长度和全局区间，算出起止落在哪个节点、哪个偏移。
 * DOM 的实际切分与插入留给调用方，便于单独测试。
 */

function locateRange(lengths, start, end) {
	if (!(end > start) || start < 0) return null;

	let offset = 0;
	let startIndex = -1;
	let startOffset = 0;
	let endIndex = -1;
	let endOffset = 0;

	for (let index = 0; index < lengths.length; index += 1) {
		const length = lengths[index];
		if (length === 0) continue;

		if (startIndex < 0 && start >= offset && start < offset + length) {
			startIndex = index;
			startOffset = start - offset;
		}
		// 区间的末尾是开区间：end 正好落在节点边界时，归属前一个节点
		if (endIndex < 0 && end > offset && end <= offset + length) {
			endIndex = index;
			endOffset = end - offset;
		}

		offset += length;
	}

	if (startIndex < 0 || endIndex < 0 || endIndex < startIndex) return null;
	return { startIndex, startOffset, endIndex, endOffset };
}

module.exports = { locateRange };
};
__modules["./src/reading/render.js"] = function (module, exports, __require) {
const { parseParameterOptions } = __require("./src/format/parameters.js");
const { createOptionsElement } = __require("./src/ui/options-dom.js");
const { locateRange } = __require("./src/editor/text-range.js");
const { t } = __require("./src/i18n/index.js");

const SHOW_TEXT = 4;

/**
 * 阅读视图（以及导出 PDF）里的折叠渲染。
 *
 * 编辑视图有 CodeMirror 的装饰系统，阅读视图只有已经渲染好的 HTML：
 * 语法高亮会把代码拆成一堆 <span> 和文本节点，所以这里先在文本节点层面
 * 定位区间，再就地切开插入标签，尽量不破坏高亮。
 *
 * 「折叠位置应该在哪」不在这里算——它由 reading/source.js 复用编辑视图的
 * 锚点打分得出，这里只负责把结果画出来。
 */

function collectTextNodes(root) {
	const nodes = [];
	const walker = document.createTreeWalker(root, SHOW_TEXT);
	while (walker.nextNode()) nodes.push(walker.currentNode);
	return nodes;
}

function replaceRangeInDom(root, start, end, widget) {
	const nodes = collectTextNodes(root);
	const plan = locateRange(nodes.map((node) => node.nodeValue.length), start, end);
	if (!plan) return false;

	const startNode = nodes[plan.startIndex];
	const endNode = nodes[plan.endIndex];
	const startValue = startNode.nodeValue;
	const endValue = endNode.nodeValue;
	const parent = startNode.parentNode;

	startNode.nodeValue = startValue.slice(0, plan.startOffset);
	parent.insertBefore(widget, startNode.nextSibling);

	if (plan.startIndex === plan.endIndex) {
		const tail = endValue.slice(plan.endOffset);
		if (tail) parent.insertBefore(document.createTextNode(tail), widget.nextSibling);
	} else {
		endNode.nodeValue = endValue.slice(plan.endOffset);
		for (let index = plan.startIndex + 1; index < plan.endIndex; index += 1) {
			nodes[index].remove();
		}
	}

	return true;
}

function createReadingFold(region, handlers = {}) {
	const wrap = document.createElement("span");
	wrap.className = "inline-code-fold-reading";

	const options = parseParameterOptions(region.expression);
	const isOptions = region.displayMode === "options" && options.length > 0;
	if (isOptions) {
		// 药丸只负责展示与悬浮：不绑点击展开，编辑只能在编辑视图通过右键完成。
		const pill = createOptionsElement(region, {
			hint: t("a11y.optionsReading", { label: region.label }),
		});
		wrap.append(pill);
		if (handlers.onContextMenu) {
			pill.addEventListener("contextmenu", (event) => {
				handlers.onContextMenu(event, region, { expanded: false });
			});
		}
		return wrap;
	}

	const trigger = document.createElement("span");
	trigger.className = "inline-code-fold-label";
	trigger.setAttribute("tabindex", "0");
	trigger.setAttribute("role", "button");
	trigger.textContent = region.label;

	const content = document.createElement("span");
	content.className = "inline-code-fold-content";
	content.hidden = true;
	content.textContent = region.expression.slice(region.label.length);

	const toggleOriginal = () => {
		content.hidden = !content.hidden;
	};

	wrap.append(trigger, content);
	trigger.addEventListener("click", (event) => {
		event.preventDefault();
		toggleOriginal();
	});
	if (handlers.onContextMenu) {
		trigger.addEventListener("contextmenu", (event) => {
			handlers.onContextMenu(event, region, {
				expanded: !content.hidden,
				toggleOriginal,
			});
		});
	}

	return wrap;
}

/**
 * 在已经渲染好的代码块里应用若干区间。
 * 从后往前替换，前面的偏移量就不会因为 DOM 变化而失效。
 */
function applyReadingRegions(codeElement, regions, handlers = {}) {
	const ordered = [...regions].sort((left, right) => right.localFrom - left.localFrom);
	let applied = 0;
	for (const region of ordered) {
		const widget = createReadingFold(region, handlers);
		if (replaceRangeInDom(codeElement, region.localFrom, region.localFrom + region.length, widget)) {
			applied += 1;
		}
	}
	return applied;
}

module.exports = { collectTextNodes, replaceRangeInDom, createReadingFold, applyReadingRegions };
};
__modules["./src/reading/source.js"] = function (module, exports, __require) {
const { listCodeBlocks } = __require("./src/editor/blocks.js");
const { selectRecordCandidate } = __require("./src/editor/recover.js");

/**
 * 阅读视图没有 CodeMirror 编辑器，但折叠位置复原需要「全文 + 代码块列表 + 偏移换算」。
 * 这里用纯文本拼一个只实现这几个方法的替身，让 selectRecordCandidate 原样复用，
 * 编辑视图和阅读视图因此共享同一套锚点打分，而不是各自一套匹配规则。
 */
function createTextSurface(text) {
	const lines = text.split("\n");
	const lineStarts = [];
	let offset = 0;
	for (const line of lines) {
		lineStarts.push(offset);
		offset += line.length + 1;
	}

	return {
		getValue: () => text,
		lineCount: () => lines.length,
		getLine: (index) => lines[index] ?? "",
		posToOffset: ({ line, ch }) => (lineStarts[line] ?? text.length) + ch,
		offsetToPos: (pos) => {
			let line = 0;
			while (line + 1 < lineStarts.length && lineStarts[line + 1] <= pos) line += 1;
			return { line, ch: pos - lineStarts[line] };
		},
	};
}

/**
 * 把保存的记录投影成「第几个代码块、块内偏移多少」。
 * 记录里的 expanded 是编辑视图的展开状态：开启「记住展开状态」时，展开过的记录
 * 在阅读视图里保持原文；没开启就不作数，否则笔记的显示会依赖一个已经被关掉的旧状态。
 */
function resolveReadingRegions(surface, blocks, records, { respectExpanded = true } = {}) {
	const regions = [];

	for (const record of records) {
		if (!record.expression) continue;
		const isOptions = record.displayMode === "options";
		// 选项药丸没有展开态，旧记录里残留的 expanded 不应让它在阅读视图消失
		if (!isOptions && respectExpanded && record.expanded) continue;
		const match = selectRecordCandidate(surface, record, blocks);
		if (!match) continue;

		const bracketFrom = match.expression.indexOf("[");
		if (bracketFrom <= 0 || !match.expression.endsWith("]")) continue;

		regions.push({
			id: record.id,
			blockIndex: match.block.index,
			localFrom: match.position - match.block.contentFrom,
			length: match.expression.length,
			expression: match.expression,
			label:
				record.anchor?.label ||
				match.expression.slice(0, bracketFrom).trimEnd(),
			displayMode: record.displayMode || "standard",
		});
	}

	return regions;
}

function normalizeCodeText(value) {
	return value.replace(/\r\n/g, "\n").replace(/\n+$/, "");
}

/**
 * 把渲染出来的 <code> 文本对回源码里的代码块。
 * 阅读视图拿不到「这是第几个块」，只能按内容比对；对不上就跳过，宁可不折。
 *
 * skip 用来排除「已经被前面的渲染块认领」的源码块：笔记里出现两个内容完全相同的
 * 代码块时，两次比对都会命中第一个，第二个渲染块就会拿不到块序号。
 */
function findRenderedBlock(blocks, text, codeText, skip = null) {
	const target = normalizeCodeText(codeText);
	if (!target) return null;
	for (const block of blocks) {
		if (skip && skip.has(block.index)) continue;
		if (normalizeCodeText(text.slice(block.contentFrom, block.contentTo)) === target) {
			return block;
		}
	}
	return null;
}

module.exports = { createTextSurface, resolveReadingRegions, normalizeCodeText, findRenderedBlock };
};
__modules["./src/plugin/actions.js"] = function (module, exports, __require) {
const { Notice } = require("obsidian");
const { parseSelectedParameter } = __require("./src/editor/selection.js");
const { parameterFoldField, addRegionEffect } = __require("./src/editor/decorations.js");
const { createRegionId } = __require("./src/util/id.js");
const { getActivePlugin } = __require("./src/state.js");
const { t } = __require("./src/i18n/index.js");

/**
 * 把当前选区登记成一个折叠区域（不改动文本）。
 */
function registerSelectedParameter(editor) {
	const parsedRegion = parseSelectedParameter(editor);
	if (!parsedRegion) {
		new Notice(t("notice.selectionInvalid"));
		return false;
	}
	const plugin = getActivePlugin();
	const filePath = plugin?.app.workspace.getActiveFile()?.path;
	const region = {
		...parsedRegion,
		id: createRegionId(),
		filePath,
		displayMode: plugin?.settings?.defaultDisplayMode || "standard",
	};

	const editorView = editor.cm;
	if (!editorView) {
		new Notice(t("notice.noEditor"));
		return false;
	}

	editor.setCursor(editor.getCursor("from"));
	editorView.dispatch({ effects: addRegionEffect.of(region) });
	plugin?.saveRegion(editor, region);
	return true;
}

function findRegisteredRegionAtCursor(editor) {
	const editorView = editor.cm;
	if (!editorView) return null;
	const field = editorView.state.field(parameterFoldField, false);
	if (!field) return null;

	const offset = editor.posToOffset(editor.getCursor("head"));
	const region = field.regions.find(
		(item) =>
			(offset >= item.labelFrom && offset <= item.labelTo) ||
			(offset >= item.bracketFrom && offset <= item.bracketTo),
	);
	if (!region) return null;

	return {
		region,
		expanded: field.expanded.has(region.id),
		editorView,
	};
}

function findRegisteredRegionById(editor, regionId) {
	const editorView = editor.cm;
	if (!editorView || !regionId) return null;
	const field = editorView.state.field(parameterFoldField, false);
	if (!field) return null;
	const region = field.regions.find((item) => item.id === regionId);
	if (!region) return null;
	return {
		region,
		expanded: field.expanded.has(region.id),
		editorView,
	};
}

module.exports = {
	registerSelectedParameter,
	findRegisteredRegionAtCursor,
	findRegisteredRegionById,
};
};
__modules["./src/main.js"] = function (module, exports, __require) {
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
} = __require("./src/editor/decorations.js");
const { listCodeBlocks, findContainingCodeBlock } = __require("./src/editor/blocks.js");
const { regionsToToggle } = __require("./src/editor/bulk.js");
const { parseSelectedParameter } = __require("./src/editor/selection.js");
const { buildAnchor } = __require("./src/editor/anchor.js");
const { selectRecordCandidate } = __require("./src/editor/recover.js");
const { parseParameterOptions } = __require("./src/format/parameters.js");
const { countOccurrencesBefore } = __require("./src/editor/sync.js");
const { createRegionId } = __require("./src/util/id.js");
const { ParameterSetupModal } = __require("./src/ui/setup-modal.js");
const FoldSettingsTab = __require("./src/ui/settings-tab.js");
const FoldOverviewModal = __require("./src/ui/overview-modal.js");
const { teardownOptionsPopup } = __require("./src/ui/options-dom.js");
const { normalizeSettings } = __require("./src/settings/defaults.js");
const { t, applyLanguageSetting } = __require("./src/i18n/index.js");
const { applyReadingRegions } = __require("./src/reading/render.js");
const { createTextSurface, resolveReadingRegions, findRenderedBlock } = __require("./src/reading/source.js");
const {
	registerSelectedParameter,
	findRegisteredRegionAtCursor,
	findRegisteredRegionById,
} = __require("./src/plugin/actions.js");
const {
	setActivePlugin,
	getActivePlugin,
	setContextRegionId,
	getContextRegionId,
} = __require("./src/state.js");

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
};
module.exports = __require("./src/main.js");
