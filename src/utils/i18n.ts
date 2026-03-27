import { createI18n } from 'vue-i18n';
import zhCNCommon from '@/utils/locales/zh-CN/common';
import zhCNSteps from '@/utils/locales/zh-CN/steps';
import zhCNForm from '@/utils/locales/zh-CN/form';    
import zhTWCommon from '@/utils/locales/zh-TW/common';
import zhTWSteps from '@/utils/locales/zh-TW/steps';
import zhTWForm from '@/utils/locales/zh-TW/form';
import enCommon from '@/utils/locales/en/common';
import enSteps from '@/utils/locales/en/steps';
import enForm from '@/utils/locales/en/form';
const messages = {
  'zh-CN': {
    common: zhCNCommon,
    steps: zhCNSteps,
    form: zhCNForm,
  },
  'zh-TW': {
    common: zhTWCommon,
    steps: zhTWSteps,
    form: zhTWForm,
  },
  en: {
    common: enCommon,
    steps: enSteps,
    form: enForm,
  },
};
console.log(messages);
const i18n = createI18n({
  legacy: false,
  locale: localStorage.getItem('language') || 'zh-CN',
  fallbackLocale: 'zh-CN',
  messages,
});

export default i18n;
export const t = i18n.global.t.bind(i18n.global);
