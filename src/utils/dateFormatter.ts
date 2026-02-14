import { formatDistanceToNow, format } from 'date-fns';
import { es, enUS } from 'date-fns/locale';
import i18n from '../i18n';

const getLocale = () => (i18n.language === 'es' ? es : enUS);

export const timeAgo = (date: string | Date): string => {
  return formatDistanceToNow(new Date(date), {
    addSuffix: false,
    locale: getLocale(),
  });
};

export const formatDate = (date: string | Date, formatStr: string = 'PPP'): string => {
  return format(new Date(date), formatStr, { locale: getLocale() });
};

export const formatNumber = (num: number): string => {
  if (num >= 1_000_000) {
    return `${(num / 1_000_000).toFixed(1)}M`;
  }
  if (num >= 1_000) {
    return `${(num / 1_000).toFixed(1)}K`;
  }
  return num.toString();
};
