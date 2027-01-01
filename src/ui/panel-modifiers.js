/**
 * 选项面板「按住修饰键显示全部注释」的状态机。
 *
 * 只记录当前按住了哪些修饰键（Shift / Control），不碰 DOM，便于单测。
 * `onChange` 只在「面板是否处于全部显示状态」发生翻转时触发一次，
 * 修饰键连发、重复按下同一键都不会反复触发。
 */

const MODIFIER_KEYS = new Set(["Shift", "Control"]);

function createModifierState(onChange = () => {}) {
	const held = new Set();

	const update = (mutate) => {
		const before = held.size > 0;
		mutate();
		const after = held.size > 0;
		if (before !== after) onChange(after);
	};

	return {
		isActive: () => held.size > 0,

		/** 返回该键是不是修饰键。 */
		keyDown(key) {
			if (!MODIFIER_KEYS.has(key)) return false;
			update(() => held.add(key));
			return true;
		},

		/** 返回该键是不是修饰键。 */
		keyUp(key) {
			if (!MODIFIER_KEYS.has(key)) return false;
			update(() => held.delete(key));
			return true;
		},

		/** 指针进入面板时用鼠标事件里的修饰键状态补齐（进入前已经按住的情况）。 */
		sync(sample) {
			update(() => {
				if (sample?.shiftKey) held.add("Shift");
				if (sample?.ctrlKey) held.add("Control");
			});
		},

		reset() {
			update(() => held.clear());
		},
	};
}

module.exports = { createModifierState, MODIFIER_KEYS };
