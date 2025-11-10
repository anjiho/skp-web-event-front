import { createI18n } from "vue-i18n";
import ko from "@/locales/ko.json";
import zh from "@/locales/zh.json";
import zhTW from "@/locales/zh-TW.json";

const i18n = new createI18n({
  locale: navigator.language,
  fallbackLocale: "ko",
  messages: { ko, zh, "zh-TW": zhTW },
});

export default i18n;
