import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        Dana: ['Dana', 'sans-serif'],
        DanaMedium: ['Dana Medium', 'Dana', 'sans-serif'],
        DanaDemiBold: ['Dana DemiBold', 'Dana', 'sans-serif'],
        MorabbaLight: ['Morabba Light', 'sans-serif'],
        MorabbaMedium: ['Morabba Medium', 'sans-serif'],
        MorabbaBold: ['Morabba Bold', 'sans-serif'],
      },
      colors: {
        navy: {
          50: '#e8eef5',
          100: '#c5d3e6',
          200: '#9eb5d4',
          300: '#7797c2',
          400: '#5880b5',
          500: '#3a69a8',
          600: '#2e5487',
          700: '#234066',
          800: '#182c46',
          900: '#0d1825',
          950: '#070c13',
        },
        gold: {
          50: '#fef9e8',
          100: '#fdf0c5',
          200: '#fce39f',
          300: '#fbd679',
          400: '#facc5c',
          500: '#f9c23f',
          600: '#e0a832',
          700: '#c48c26',
          800: '#a5701c',
          900: '#865412',
          950: '#6b3d0a',
        },
      },
    },
  },
  plugins: [],
};

export default config;
