// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/**
 * i18n Navigation
 * Locale-aware navigation utilities for next-intl
 */

import { createNavigation } from 'next-intl/navigation';
import { defineRouting } from 'next-intl/routing';
import { locales, defaultLocale } from './config';

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: 'as-needed',
});

export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
