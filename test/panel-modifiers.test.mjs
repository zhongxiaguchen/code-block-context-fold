import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { createModifierState, MODIFIER_KEYS } = require("../src/ui/panel-modifiers.js");

test("只认 Shift 和 Control 两个修饰键", () => {
	assert.deepEqual([...MODIFIER_KEYS].sort(), ["Control", "Shift"]);
	const state = createModifierState();
	assert.equal(state.keyDown("a"), false);
	assert.equal(state.isActive(), false);
	assert.equal(state.keyUp("a"), false);
	assert.equal(state.keyDown("Alt"), false);
	assert.equal(state.isActive(), false);
});

test("按住任一修饰键进入全部显示，松开最后一个才退出", () => {
	const changes = [];
	const state = createModifierState((active) => changes.push(active));

	state.keyDown("Shift");
	assert.equal(state.isActive(), true);
	state.keyDown("Control");
	assert.equal(state.isActive(), true);
	state.keyUp("Shift");
	assert.equal(state.isActive(), true);
	state.keyUp("Control");
	assert.equal(state.isActive(), false);

	assert.deepEqual(changes, [true, false]);
});

test("重复按下同一修饰键不重复触发回调", () => {
	let calls = 0;
	const state = createModifierState(() => {
		calls += 1;
	});
	state.keyDown("Shift");
	state.keyDown("Shift");
	state.keyUp("Shift");
	state.keyUp("Shift");
	assert.equal(calls, 2);
	assert.equal(state.isActive(), false);
});

test("进入面板时已按住的修饰键由鼠标事件补齐", () => {
	const state = createModifierState();
	state.sync({ shiftKey: true, ctrlKey: false });
	assert.equal(state.isActive(), true);
	state.keyUp("Shift");
	assert.equal(state.isActive(), false);
});

test("reset 清空状态并只在原本激活时通知", () => {
	const changes = [];
	const state = createModifierState((active) => changes.push(active));
	state.reset();
	assert.deepEqual(changes, []);
	state.keyDown("Control");
	state.reset();
	assert.equal(state.isActive(), false);
	assert.deepEqual(changes, [true, false]);
});
