import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'wouter';
import { getPageTitle } from '@/locales/page-titles';

export function PageTitle() {
  const [location] = useLocation();
  const { i18n } = useTranslation();
  const title = getPageTitle(location, i18n.resolvedLanguage || i18n.language || 'en');
  useEffect(() => { document.title = title; }, [title]);
  return null;
}
