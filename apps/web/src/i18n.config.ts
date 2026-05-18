import { createI18n } from 'vue-i18n';
import uk from '@/i18n/uk/common.json';
import en from '@/i18n/en/common.json';

const i18n = createI18n({
  legacy: false,
  locale: 'uk',
  fallbackLocale: 'en',
  messages: {
    uk,
    en,
  },
});

export default i18n;
