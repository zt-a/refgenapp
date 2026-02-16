import * as Localization from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './en';
import ky from './ky';
import ru from './ru';

const CIS_COUNTRIES = [
  'RU', 'UA', 'BY', 'KZ', 'AZ', 'AM', 'GE', 'MD', 'TJ', 'TM', 'UZ', 'KG'
];

const KYRGYZSTAN_COUNTRY = 'KG';

const getDeviceLanguage = (): string => {
  const locale = Localization.getLocales()[0];
  const languageCode = locale?.languageCode?.toUpperCase() || 'EN';
  const countryCode = locale?.regionCode?.toUpperCase() || '';
  
  // if (countryCode === KYRGYZSTAN_COUNTRY) {
  //   return 'ky';
  // }
  
  if (CIS_COUNTRIES.includes(countryCode)) {
    return 'ru';
  }
  
  if (languageCode === 'RU') {
    return 'ru';
  }
  
  if (languageCode === 'KY' || languageCode === 'KG') {
    return 'ky';
  }
  
  return 'en';
};

const resources = {
  en,
  ru,
  ky,
};

const initLanguage = getDeviceLanguage();

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: initLanguage,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    compatibilityJSON: 'v4',
  });

export default i18n;
