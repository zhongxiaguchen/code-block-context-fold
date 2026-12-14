const { PluginSettingTab, Setting } = require("obsidian");
const FoldOverviewModal = require("./overview-modal");
const { t, applyLanguageSetting } = require("../i18n");

/**
 * 设置页：两个行为开关、界面语言，外加折叠总览入口。
 */
class FoldSettingsTab extends PluginSettingTab {
	constructor(app, plugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display() {
		const { containerEl } = this;
		containerEl.empty();

		new Setting(containerEl)
			.setName(t("settings.defaultMode.name"))
			.setDesc(t("settings.defaultMode.desc"))
			.addDropdown((dropdown) =>
				dropdown
					.addOption("standard", t("settings.modeStandard"))
					.addOption("options", t("settings.modeOptions"))
					.setValue(this.plugin.settings.defaultDisplayMode)
					.onChange(async (value) => {
						this.plugin.settings.defaultDisplayMode = value;
						await this.plugin.saveSettings();
					}),
			);

		new Setting(containerEl)
			.setName(t("settings.reading.name"))
			.setDesc(t("settings.reading.desc"))
			.addToggle((toggle) =>
				toggle.setValue(this.plugin.settings.readingView).onChange(async (value) => {
					this.plugin.settings.readingView = value;
					await this.plugin.saveSettings();
				}),
			);

		new Setting(containerEl)
			.setName(t("settings.remember.name"))
			.setDesc(t("settings.remember.desc"))
			.addToggle((toggle) =>
				toggle.setValue(this.plugin.settings.rememberExpanded).onChange(async (value) => {
					this.plugin.settings.rememberExpanded = value;
					await this.plugin.saveSettings();
				}),
			);

		new Setting(containerEl)
			.setName(t("settings.overview.name"))
			.setDesc(t("settings.overview.desc"))
			.addButton((button) =>
				button.setButtonText(t("settings.overview.open")).onClick(() => {
					new FoldOverviewModal(this.app, this.plugin).open();
				}),
			);

		new Setting(containerEl)
			.setName(t("settings.language.name"))
			.setDesc(t("settings.language.desc"))
			.addDropdown((dropdown) =>
				dropdown
					.addOption("auto", t("settings.languageAuto"))
					.addOption("zh", t("settings.languageZh"))
					.addOption("en", t("settings.languageEn"))
					.setValue(this.plugin.settings.language)
					.onChange(async (value) => {
						this.plugin.settings.language = value;
						applyLanguageSetting(value);
						this.plugin.applyLocalizedName();
						await this.plugin.saveSettings();
						// 立刻按新语言重画本页，让改动当场可见；命令与功能区名称要重载后才更新。
						this.display();
					}),
			);

		containerEl.createEl("p", {
			text: t("settings.privacy"),
			cls: "setting-item-description",
		});
	}
}

module.exports = FoldSettingsTab;
