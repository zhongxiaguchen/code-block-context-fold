import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { refreshRegionFromText, countOccurrencesBefore } = require("../src/editor/sync.js");

function regionOf(text, label = "Cull") {
	const labelFrom = text.indexOf(label);
	const bracketFrom = text.indexOf("[", labelFrom);
	return {
		label,
		expression: text.slice(labelFrom),
		labelFrom,
		labelTo: labelFrom + label.length,
		bracketFrom,
		bracketTo: labelFrom + text.slice(labelFrom).length,
	};
}

test("展开后修改表达式：同步新的表达式与标签", () => {
	const before = regionOf("Cull[back/Front]");
	const after = "Cull[back/Front/Off]";
	// 真实场景里偏移先由 CodeMirror 的 changes.mapPos 映射到新位置
	const mapped = { ...before, bracketTo: before.bracketTo + "/Off".length };
	const updated = refreshRegionFromText(mapped, after);
	assert.equal(updated.expression, after);
	assert.equal(updated.label, "Cull");
	assert.equal(updated.labelFrom, before.labelFrom);
	assert.equal(updated.bracketTo, mapped.bracketTo);
});

test("展开后修改标签：标签与表达式一起更新", () => {
	const before = regionOf("Cull[back]");
	const after = "混合模式[back]";
	const updated = refreshRegionFromText(before, after);
	assert.equal(updated.label, "混合模式");
	assert.equal(updated.expression, after);
});

test("文本未变化时返回原对象，避免无谓重渲染", () => {
	const text = "Cull[back]";
	const before = regionOf(text);
	assert.equal(refreshRegionFromText(before, text), before);
});

test("重复表达式按位置统计序号", () => {
	const text = "A[x]\nA[x]\nA[x]";
	assert.equal(countOccurrencesBefore(text, "A[x]", 0), 0);
	assert.equal(countOccurrencesBefore(text, "A[x]", 5), 1);
	assert.equal(countOccurrencesBefore(text, "A[x]", 10), 2);
	assert.equal(countOccurrencesBefore(text, "", 10), 0);
});
