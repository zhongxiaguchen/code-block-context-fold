import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

class FakeElement {
	constructor(tagName) {
		this.tagName = tagName;
		this.className = "";
		this.textContent = "";
		this.hidden = false;
		this.children = [];
		this.listeners = new Map();
	}

	append(...nodes) {
		this.children.push(...nodes);
	}

	appendChild(node) {
		this.children.push(node);
		return node;
	}

	setAttribute(name, value) {
		this.attributes = this.attributes || {};
		this.attributes[name] = value;
	}

	addEventListener(type, listener) {
		if (!this.listeners.has(type)) this.listeners.set(type, []);
		this.listeners.get(type).push(listener);
	}

	emit(type, event) {
		for (const listener of this.listeners.get(type) || []) listener(event);
	}
}

function withFakeDocument(run) {
	const previous = globalThis.document;
	globalThis.document = { createElement: (tag) => new FakeElement(tag) };
	try {
		return run();
	} finally {
		if (previous === undefined) delete globalThis.document;
		else globalThis.document = previous;
	}
}

const REGION = {
	label: "Cull",
	expression: "Cull[back/Front/Off]",
	displayMode: "standard",
};

test("阅读视图标签：单击切换原文显隐", () => {
	withFakeDocument(() => {
		const { createReadingFold } = require("../src/reading/render.js");
		const wrap = createReadingFold(REGION);
		const [trigger, content] = wrap.children;
		assert.equal(content.hidden, true);
		let prevented = false;
		trigger.emit("click", { preventDefault: () => { prevented = true; } });
		assert.equal(prevented, true);
		assert.equal(content.hidden, false);
		trigger.emit("click", { preventDefault() {} });
		assert.equal(content.hidden, true);
	});
});

test("阅读视图标签：右键回调拿到区域与原文显隐动作", () => {
	withFakeDocument(() => {
		const { createReadingFold } = require("../src/reading/render.js");
		const calls = [];
		const wrap = createReadingFold(REGION, {
			onContextMenu: (event, region, actions) => calls.push({ event, region, actions }),
		});
		const [trigger, content] = wrap.children;
		const event = { type: "contextmenu" };
		trigger.emit("contextmenu", event);

		assert.equal(calls.length, 1);
		assert.equal(calls[0].region, REGION);
		assert.equal(calls[0].actions.expanded, false);
		calls[0].actions.toggleOriginal();
		assert.equal(content.hidden, false);
		trigger.emit("contextmenu", event);
		assert.equal(calls[1].actions.expanded, true);
	});
});

test("阅读视图标签：没有提供右键回调时不绑定 contextmenu", () => {
	withFakeDocument(() => {
		const { createReadingFold } = require("../src/reading/render.js");
		const wrap = createReadingFold(REGION);
		const [trigger] = wrap.children;
		assert.equal(trigger.listeners.has("contextmenu"), false);
	});
});

test("阅读视图选项药丸：右键同样能触发回调，但不提供展开动作", () => {
	withFakeDocument(() => {
		const { createReadingFold } = require("../src/reading/render.js");
		const region = {
			id: "fold-1",
			label: "Cull",
			expression: "Cull[back//后\nFront//前]",
			displayMode: "options",
		};
		let received = null;
		const wrap = createReadingFold(region, {
			onContextMenu: (event, value, actions) => { received = { event, value, actions }; },
		});
		const [trigger] = wrap.children;
		const event = { type: "contextmenu" };
		trigger.emit("contextmenu", event);
		assert.equal(received.value, region);
		assert.equal(received.actions.toggleOriginal, undefined);
		// 药丸只做展示：没有原文节点，点击也不产生任何状态变化
		assert.equal(wrap.children.length, 1);
		trigger.emit("click", { preventDefault() {} });
		assert.equal(wrap.children.length, 1);
	});
});
