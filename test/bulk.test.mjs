import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { regionsToToggle } = require("../src/editor/bulk.js");

const REGIONS = [{ id: "a" }, { id: "b" }, { id: "c" }];

test("只挑出与目标状态不一致的折叠", () => {
	assert.deepEqual(
		regionsToToggle(REGIONS, new Set(["a"]), false).map((region) => region.id),
		["a"],
	);
	assert.deepEqual(
		regionsToToggle(REGIONS, new Set(["a"]), true).map((region) => region.id),
		["b", "c"],
	);
});

test("全部已处于目标状态时返回空数组", () => {
	assert.deepEqual(regionsToToggle(REGIONS, new Set(["a", "b", "c"]), true), []);
	assert.deepEqual(regionsToToggle(REGIONS, new Set(), false), []);
});

test("没有折叠或参数异常时不抛错", () => {
	assert.deepEqual(regionsToToggle([], new Set(), true), []);
	assert.deepEqual(regionsToToggle(undefined, new Set(), true), []);
	assert.deepEqual(regionsToToggle(REGIONS, undefined, true).map((region) => region.id), ["a", "b", "c"]);
	assert.deepEqual(regionsToToggle(REGIONS, null, false), []);
});
