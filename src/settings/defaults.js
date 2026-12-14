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
