import { createI18n } from 'vue-i18n'
import zhCN from './locales/zh-CN'
import enUS from './locales/en-US'

const messages = {
  'zh-CN': zhCN,
  'en-US': enUS,
}

const i18n = createI18n({
  legacy: false,
  locale: 'en-US',
  fallbackLocale: 'en-US',
  messages,
})
export const initLang = (lang: any) => {
  i18n.global.locale = lang
  const langChange = new CustomEvent('langChange', { detail: { lang } })
  window.dispatchEvent(langChange)
  window.localStorage.setItem('ppt-lang', lang)
}

export const ChangeLanguage = (lang: any) => {
  initLang(lang)
}

export default i18n 