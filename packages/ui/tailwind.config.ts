import type { Config } from 'tailwindcss';
// @ts-ignore
import tailwindcssAnimate from 'tailwindcss-animate';
import defaultTheme from "tailwindcss/defaultTheme";

const { fontFamily } = defaultTheme;

const config = {
  darkMode: ['class', 'dark'],
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    screens: {
      sm: '360px', // Small - 360px
      xs: '375px', // Small - 375px (Mobile)
      md: '1024px', // Medium - 1024px (Tablet)
      lg: '1440px', // Large - 1440px (Desktop)
    },
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      // UI system colors
      border: 'hsl(var(--border))',
      input: 'hsl(var(--input))',
      ring: 'hsl(var(--ring))',
      background: 'hsl(var(--background))',
      foreground: 'hsl(var(--foreground))',
      primary: {
        DEFAULT: 'hsl(var(--primary))',
        foreground: 'hsl(var(--primary-foreground))',
      },
      secondary: {
        DEFAULT: 'hsl(var(--secondary))',
        foreground: 'hsl(var(--secondary-foreground))',
      },
      destructive: {
        DEFAULT: 'hsl(var(--destructive))',
        foreground: 'hsl(var(--destructive-foreground))',
      },
      muted: {
        DEFAULT: 'hsl(var(--muted))',
        foreground: 'hsl(var(--muted-foreground))',
      },
      accent: {
        DEFAULT: 'hsl(var(--accent))',
        foreground: 'hsl(var(--accent-foreground))',
      },
      popover: {
        DEFAULT: 'hsl(var(--popover))',
        foreground: 'hsl(var(--popover-foreground))',
      },
      card: {
        DEFAULT: 'hsl(var(--card))',
        foreground: 'hsl(var(--card-foreground))',
      },
      // Primary color palette
      teal: {
        100: 'hsl(var(--teal-100))',
        200: 'hsl(var(--teal-200))',
        300: 'hsl(var(--teal-300))',
        400: 'hsl(var(--teal-400))',
        500: 'hsl(var(--teal-500))',
        545: 'hsl(var(--teal-545))',
        550: 'hsl(var(--teal-550))',
        600: 'hsl(var(--teal-600))',
        700: 'hsl(var(--teal-700))',
        800: 'hsl(var(--teal-800))',
      },
      yellow: {
        100: 'hsl(var(--yellow-100))',
        200: 'hsl(var(--yellow-200))',
        300: 'hsl(var(--yellow-300))',
        400: 'hsl(var(--yellow-400))',
        500: 'hsl(var(--yellow-500))',
        600: 'hsl(var(--yellow-600))',
        700: 'hsl(var(--yellow-700))',
      },
      'primary-yellow': {
        DEFAULT: 'hsl(var(--primary-yellow))',
        foreground: 'hsl(var(--primary-yellow-foreground))',
      },
      'primary-white': {
        DEFAULT: 'hsl(var(--primary-white))',
        foreground: 'hsl(var(--primary-white-foreground))',
      },
      'primary-black': {
        DEFAULT: 'hsl(var(--primary-black))',
        foreground: 'hsl(var(--primary-black-foreground))',
      },
      // Secondary colors
      'teal-tint': 'hsl(var(--teal-tint))',
      'yellow-tint': 'hsl(var(--yellow-tint))',
      'medium-grey': 'hsl(var(--medium-grey))',
      'light-grey': 'hsl(var(--light-grey))',
      'lighter-grey': 'hsl(var(--lighter-grey))',
      'extra-light-grey': 'hsl(var(--extra-light-grey))',
      'main-grey': 'hsl(var(--main-grey))',
      // Accent colors
      'dark-teal': {
        DEFAULT: 'hsl(var(--dark-teal))',
        100: 'hsl(var(--dark-teal-100))',
        200: 'hsl(var(--dark-teal-200))',
        300: 'hsl(var(--dark-teal-300))',
        400: 'hsl(var(--dark-teal-400))',
        500: 'hsl(var(--dark-teal-500))',
        600: 'hsl(var(--dark-teal-600))',
        700: 'hsl(var(--dark-teal-700))',
      },
      'dark-grey': {
        DEFAULT: 'hsl(var(--dark-grey))',
        600: 'hsl(var(--dark-grey-600))',
      },
      green: {
        DEFAULT: 'hsl(var(--green))',
        100: 'hsl(var(--green-100))',
        150: 'hsl(var(--green-150))',
        200: 'hsl(var(--green-200))',
        300: 'hsl(var(--green-300))',
        400: 'hsl(var(--green-400))',
        500: 'hsl(var(--green-500))',
        530: 'hsl(var(--green-530))',
        550: 'hsl(var(--green-550))',
        600: 'hsl(var(--green-600))',
        700: 'hsl(var(--green-700))',
      },
      purple: {
        DEFAULT: 'hsl(var(--purple))',
        100: 'hsl(var(--purple-100))',
        200: 'hsl(var(--purple-200))',
        300: 'hsl(var(--purple-300))',
        400: 'hsl(var(--purple-400))',
        500: 'hsl(var(--purple-500))',
        600: 'hsl(var(--purple-600))',
        700: 'hsl(var(--purple-700))',
      },
      red: {
        DEFAULT: 'hsl(var(--red))',
        100: 'hsl(var(--red-100))',
        200: 'hsl(var(--red-200))',
        300: 'hsl(var(--red-300))',
        400: 'hsl(var(--red-400))',
        500: 'hsl(var(--red-500))',
        600: 'hsl(var(--red-600))',
        700: 'hsl(var(--red-700))',
      },
      blue: {
        DEFAULT: 'hsl(var(--blue))',
        100: 'hsl(var(--blue-100))',
        200: 'hsl(var(--blue-200))',
        300: 'hsl(var(--blue-300))',
        400: 'hsl(var(--blue-400))',
        500: 'hsl(var(--blue-500))',
        600: 'hsl(var(--blue-600))',
        700: 'hsl(var(--blue-700))',
      },
      sky: {
        100: 'hsl(var(--sky-100))',
      },
      // Status colors
      error: {
        DEFAULT: 'hsl(var(--error))',
        foreground: 'hsl(var(--error-foreground))',
      },
      warning: {
        DEFAULT: 'hsl(var(--warning))',
        foreground: 'hsl(var(--warning-foreground))',
      },
      // Grey scale
      grey: {
        100: 'hsl(var(--grey-100))',
        150: 'hsl(var(--grey-150))',
        200: 'hsl(var(--grey-200))',
        300: 'hsl(var(--grey-300))',
        350: 'hsl(var(--grey-350))',
        400: 'hsl(var(--grey-400))',
        500: 'hsl(var(--grey-500))',
        600: 'hsl(var(--grey-600))',
        700: 'hsl(var(--grey-700))',
        750: 'hsl(var(--grey-750))',
        800: 'hsl(var(--grey-800))',
        900: 'hsl(var(--grey-900))',
        950: 'hsl(var(--grey-950))',
      },
      orange: {
        100: 'hsl(var(--orange-100))',
        400: 'hsl(var(--orange-400))',
        700: 'hsl(var(--orange-700))',
      },
      // Add white and black for convenience
      white: 'hsl(var(--primary-white))',
      black: {
        DEFAULT: 'hsl(var(--primary-black))',
        0: 'hsl(var(--black-0))',
        1: 'hsl(var(--black-1))',
        2: 'hsl(var(--black-2))',
        3: 'hsl(var(--black-3))',
      },
    },
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', ...fontFamily.sans],
        mono: ['var(--font-mono)', ...fontFamily.mono],
        jakarta: ['var(--font-jakarta)', ...fontFamily.sans],
      },
      padding: {
        1.4: 'var(--p-5)',
        1.7: 'var(--p-7_5)',
        2.4: 'var(--p-9)',
        2.5: 'var(--p-10)',
        3.6: 'var(--p-15)',
        5.2: 'var(--p-22)',
        6.5: 'var(--p-26)',
        8.5: 'var(--p-34)',
        15: 'var(--p-60)',
        16.5: 'var(--p-65)',
        23.9: 'var(--p-93)',
        87: 'var(--p-348)',
      },
      margin: {
        0.6: 'var(--m-3)',
      },
      fontSize: {
        // Heading sizes
        h1: 'var(--h1-font-size)',
        h2: 'var(--h2-font-size)',
        h3: 'var(--h3-font-size)',
        h4: 'var(--h4-font-size)',
        h5: 'var(--h5-font-size)',
        h6: 'var(--h6-font-size)',
        // Body sizes
        body1: 'var(--body1-font-size)',
        body2: 'var(--body2-font-size)',
        body3: 'var(--body3-font-size)',
        body4: 'var(--body4-font-size)',
        // Small body sizes
        'small-body1': 'var(--small-body1-font-size)',
        'small-body2': 'var(--small-body2-font-size)',
        'small-body3': 'var(--small-body3-font-size)',
        // Input label size
        'input-label': 'var(--input-label-font-size)',
        // Caption sizes
        caption1: 'var(--caption1-font-size)',
        caption2: 'var(--caption2-font-size)',
        caption3: 'var(--caption3-font-size)',
        caption4: 'var(--caption4-font-size)',
      },
      fontWeight: {
        regular: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      lineHeight: {
        // Heading line heights
        h1: 'var(--h1-line-height)',
        h2: 'var(--h2-line-height)',
        h3: 'var(--h3-line-height)',
        h4: 'var(--h4-line-height)',
        h5: 'var(--h5-line-height)',
        h6: 'var(--h6-line-height)',
        // Body line heights
        body1: 'var(--body1-line-height)',
        body2: 'var(--body2-line-height)',
        body3: 'var(--body3-line-height)',
        body4: 'var(--body4-line-height)',
        // Small body line heights
        'small-body1': 'var(--small-body1-line-height)',
        'small-body2': 'var(--small-body2-line-height)',
        'small-body3': 'var(--small-body3-line-height)',
        // Input label line height
        'input-label': 'var(--input-label-line-height)',
        // Caption line heights
        caption1: 'var(--caption1-line-height)',
        caption2: 'var(--caption2-line-height)',
        caption3: 'var(--caption3-line-height)',
        caption4: 'var(--caption4-line-height)',
      },
      borderRadius: {
        '5xl': 'calc(var(--radius) + 1.625rem)',
        lg: 'var(--radius)',
        '2lg': 'calc(var(--radius) + 2px)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      width: {
        '2.3': 'var(--w-2_3)',
        '31p': 'var(--w-31p)',
        '47p': 'var(--w-47p)',
        '3_2': 'var(--w-3_2)',
        '3_5': 'var(--w-3_5)',
        '4_3': 'var(--w-4_3)',
        '4_5': 'var(--w-4_5)',
        '4.6': 'var(--w-4_6)',
        '6.1': 'var(--w-6_1)',
        '21': 'var(--w-21)',
        '45_1': 'var(--w-45_1)',
        '55': 'var(--w-55)',
      },
      height: {
        '7.25': 'var(--h-7_25)',
        '7.35': 'var(--h-7_35)',
        '1.4': 'var(--h-1_4)',
        '2.5': 'var(--h-2_5)',
        '3_2': 'var(--h-3_2)',
        '3_5': 'var(--h-3_5)',
        '4_3': 'var(--h-4_3)',
        '4_5': 'var(--h-4_5)',
        '5.1': 'var(--h-5_1)',
        '6.1': 'var(--h-6_1)',
        '8_2': 'var(--h-8_2)',
        '17': 'var(--h-17)',
        '1.5': 'var(--h-1_5)',
      },
      keyframes: {
        'slide-in-left': {
          from: { transform: 'translateX(-100%)', Opacity: '0' },
          to: { transform: 'translateX(0)', Opacity: '1' },
        },
        'slide-out-left': {
          from: { transform: 'translateX(0)', Opacity: '1' },
          to: { transform: 'translateX(-100%)', Opacity: '0' },
        },
        'slide-in-right': {
          from: { transform: 'translateX(100%)', Opacity: '0' },
          to: { transform: 'translateX(0)', Opacity: '1' },
        },
        'slide-out-right': {
          from: { transform: 'translateX(0)', Opacity: '1' },
          to: { transform: 'translateX(100%)', Opacity: '0' },
        },
      },
      animation: {
        'slide-in-left': 'slide-in-left 0.3s ease-out',
        'slide-out-left': 'slide-out-left 0.3s ease-in',
        'slide-in-right': 'slide-in-right 0.3s ease-out',
        'slide-out-right': 'slide-out-right 0.3s ease-in',
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;

export default config;
