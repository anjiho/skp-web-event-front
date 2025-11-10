import { createI18n } from "vue-i18n";
import en from "@/locales/en.json";
import ja from "@/locales/ja.json";
import ko from "@/locales/ko.json";
import zh from "@/locales/zh.json";
import zhCN from "@/locales/zh-CN.json";
import zhTW from "@/locales/zh-TW.json";

const i18n = new createI18n({
  legacy: false,
  locale: navigator.language,
  fallbackLocale: "ko",
  messages: { en, ja, ko, zh, "zh-CN": zhCN, "zh-TW": zhTW },
});

export default i18n;
