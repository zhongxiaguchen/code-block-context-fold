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
