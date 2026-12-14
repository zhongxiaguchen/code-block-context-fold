const { Modal } = require("obsidian");
const { t } = require("../i18n");

/**
 * 通用二次确认。只用于不可撤销的动作（例如清理失效记录），
 * 所以默认焦点落在「取消」，误触 Enter 不会直接执行。
 */
class ConfirmModal extends Modal {
	constructor(app, { title, body, confirmText, onConfirm }) {
		super(app);
		this.config = { title, body, confirmText, onConfirm };
	}

	onOpen() {
		const { title, body, confirmText, onConfirm } = this.config;
		const content = this.contentEl;
		content.replaceChildren();
		content.classList.add("parameter-confirm");

		content.createEl("h2", { text: title });
		content.createEl("p", { text: body });

		const actions = content.createDiv({ cls: "parameter-setup-actions" });
		const cancel = actions.createEl("button", { text: t("modal.cancel") });
		cancel.addEventListener("click", () => this.close());
		const confirm = actions.createEl("button", {
			text: confirmText || t("confirm.ok"),
			cls: "mod-warning",
		});
		confirm.addEventListener("click", () => {
			this.close();
			void onConfirm();
		});
		cancel.focus();
	}

	onClose() {
		this.contentEl.replaceChildren();
	}
}

module.exports = { ConfirmModal };
