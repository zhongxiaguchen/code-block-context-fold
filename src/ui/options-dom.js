const { parseParameterOptions } = require("../format/parameters");
const { t } = require("../i18n");

/**
 * 「参数 ▾」药丸 + 选项悬浮面板的 DOM。
 * 编辑器里的 Widget 和阅读视图的后期渲染共用同一份结构，样式与交互只维护一次。
 *
 * 面板是模块级单例：同一时刻只可能有一个面板可见，而阅读视图的 DOM 由 Obsidian
 * 直接管理、没有销毁钩子。如果每个折叠各建一个挂在 body 上的面板，笔记重新渲染时
 * 那些面板会留在 body、window 监听器也会跟着累积。单例把监听器数量压成固定几个。
 */

let panelElement = null;
let closeTimer = null;
let panelOwner = null;

const cancelClose = () => {
	if (closeTimer) window.clearTimeout(closeTimer);
	closeTimer = null;
};

function closePanel() {
	cancelClose();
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

function rowFromEvent(event) {
	return event.target instanceof Element
		? event.target.closest(".inline-code-fold-option")
		: null;
}

function positionComment(row) {
	const comment = row.querySelector(".inline-code-fold-option-comment");
	if (!comment) return;
	const rowRect = row.getBoundingClientRect();
	const commentRect = comment.getBoundingClientRect();
	const left = rowRect.right + 10 + commentRect.width <= window.innerWidth - 8
		? rowRect.right + 10
		: Math.max(8, rowRect.left - commentRect.width - 10);
	comment.style.left = `${left}px`;
	comment.style.top = `${Math.max(8, Math.min(rowRect.top, window.innerHeight - commentRect.height - 8))}px`;
}

function createOptionRow(option) {
	const row = document.createElement("span");
	row.className = "inline-code-fold-option";
	row.setAttribute("role", "listitem");
	row.setAttribute("tabindex", "0");

	const value = document.createElement("span");
	value.className = "inline-code-fold-option-value";
	value.textContent = option.value;
	row.appendChild(value);

	const comment = document.createElement("span");
	comment.className = "inline-code-fold-option-comment";
	comment.textContent = option.comment || t("options.noComment");
	row.appendChild(comment);

	return row;
}

function ensurePanel() {
	if (panelElement) return panelElement;

	panelElement = document.createElement("span");
	panelElement.className = "inline-code-fold-options-panel";
	panelElement.setAttribute("role", "list");
	panelElement.addEventListener("mouseenter", cancelClose);
	panelElement.addEventListener("mouseleave", scheduleClose);
	panelElement.addEventListener("focusout", scheduleClose);
	panelElement.addEventListener("keydown", (event) => {
		if (event.key === "Escape") closePanel();
	});
	panelElement.addEventListener("mouseover", (event) => {
		const row = rowFromEvent(event);
		if (row) positionComment(row);
	});
	panelElement.addEventListener("focusin", (event) => {
		cancelClose();
		const row = rowFromEvent(event);
		if (row) positionComment(row);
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
	if (!panelElement) return;
	window.removeEventListener("resize", closePanel);
	window.removeEventListener("scroll", onWindowScroll, true);
	panelElement = null;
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
