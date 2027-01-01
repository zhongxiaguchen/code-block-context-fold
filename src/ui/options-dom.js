const { parseParameterOptions } = require("../format/parameters");
const { getActivePlugin } = require("../state");
const { t } = require("../i18n");
const { createModifierState } = require("./panel-modifiers");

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
