const { WidgetType } = require("@codemirror/view");
const { createOptionsElement } = require("./options-dom");
const { getActivePlugin } = require("../state");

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
