/**
 * React Utility Yard — Shared Tailwind CSS Preset
 *
 * Usage in tailwind.config.js:
 *   import ruyPreset from 'react-utility-yard/tailwind-preset';
 *   export default { presets: [ruyPreset], ... };
 *
 * Or in CommonJS:
 *   presets: [require('react-utility-yard/tailwind-preset')],
 */
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        ruy: {
          base: 'var(--ruy-bg-base)',
          surface: 'var(--ruy-bg-surface)',
          'surface-hover': 'var(--ruy-bg-surface-hover)',
          'surface-active': 'var(--ruy-bg-surface-active)',
          elevated: 'var(--ruy-bg-elevated)',
          popover: 'var(--ruy-bg-popover)',
          glass: 'var(--ruy-glass-bg)',
          'glass-border': 'var(--ruy-glass-border)',
          border: 'var(--ruy-border-color)',
          'border-hover': 'var(--ruy-border-color-hover)',
          primary: 'var(--ruy-text-primary)',
          secondary: 'var(--ruy-text-secondary)',
          muted: 'var(--ruy-text-muted)',
          inverse: 'var(--ruy-text-inverse)',
          accent: 'var(--ruy-accent)',
          'accent-hover': 'var(--ruy-accent-hover)',
          'accent-muted': 'var(--ruy-accent-muted)',
          success: 'var(--ruy-success)',
          warning: 'var(--ruy-warning)',
          danger: 'var(--ruy-danger)',
          info: 'var(--ruy-info)',
        },
      },
      fontFamily: {
        sans: ['var(--ruy-font-sans)'],
        mono: ['var(--ruy-font-mono)'],
      },
      borderRadius: {
        'ruy-xs': 'var(--ruy-radius-xs)',
        'ruy-sm': 'var(--ruy-radius-sm)',
        'ruy-md': 'var(--ruy-radius-md)',
        'ruy-lg': 'var(--ruy-radius-lg)',
        'ruy-xl': 'var(--ruy-radius-xl)',
        'ruy-2xl': 'var(--ruy-radius-2xl)',
      },
      boxShadow: {
        'ruy-xs': 'var(--ruy-shadow-xs)',
        'ruy-sm': 'var(--ruy-shadow-sm)',
        'ruy-md': 'var(--ruy-shadow-md)',
        'ruy-lg': 'var(--ruy-shadow-lg)',
        'ruy-xl': 'var(--ruy-shadow-xl)',
        'ruy-glass': 'var(--ruy-glass-shadow)',
        'ruy-accent': 'var(--ruy-accent-glow)',
      },
      keyframes: {
        'ruy-fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'ruy-slide-up': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'ruy-slide-down': {
          from: { opacity: '0', transform: 'translateY(-8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'ruy-scale-in': {
          from: { opacity: '0', transform: 'scale(0.95)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'ruy-fade-in': 'ruy-fade-in var(--ruy-transition-normal) forwards',
        'ruy-slide-up': 'ruy-slide-up var(--ruy-transition-normal) forwards',
        'ruy-slide-down': 'ruy-slide-down var(--ruy-transition-normal) forwards',
        'ruy-scale-in': 'ruy-scale-in var(--ruy-transition-normal) forwards',
      },
    },
  },
};
