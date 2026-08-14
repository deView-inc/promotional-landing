// src/shared/config/fonts.ts

import { Roboto, Space_Grotesk } from 'next/font/google'

export const fontSans = Roboto({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-roboto',
  display: 'swap',
  fallback: ['Arial', 'sans-serif'],
})

export const fontBrand = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
  fallback: ['Arial', 'sans-serif'],
})
