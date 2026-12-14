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
