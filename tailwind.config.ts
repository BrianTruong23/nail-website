import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fdf4f5',
          100: '#fce8eb',
          200: '#f9d5db',
          300: '#f4b3bd',
          400: '#ed8a9a',
          500: '#e56b7e',
          600: '#d04761',
          700: '#b0344f',
          800: '#932e47',
          900: '#7d2b42',
        },
        secondary: {
          50: '#f8f7f4',
          100: '#efede5',
          200: '#ddd9ca',
          300: '#c5bfa9',
          400: '#ada387',
          500: '#9b8e6f',
          800: '#786953',
          900: '#655847',
        },
        accent: {
          50: '#fff8f3',
          100: '#feeee3',
          200: '#fcd9c1',
          300: '#fac09f',
          400: '#f79967',
          500: '#f47842',
          600: '#e15a24',
          700: '#bc4419',
          800: '#96391a',
          900: '#793119',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
