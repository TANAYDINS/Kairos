/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: '#F0FDFA',
        surface:    '#FFFFFF',
        primary:    '#0D9488',   // Teal-600
        secondary:  '#06B6D4',   // Cyan-500
        accent:     '#F59E0B',   // Amber-500
        success:    '#10B981',   // Emerald-500
        dark:       '#0F172A',   // Slate-900
        muted:      '#64748B',   // Slate-500
        border:     '#E2E8F0',   // Slate-200
      },
      fontFamily: { sans: ['Inter', 'sans-serif'] },
      boxShadow: {
        card: '0 1px 3px rgba(13,148,136,0.06), 0 4px 12px rgba(13,148,136,0.04)',
        'card-hover': '0 4px 16px rgba(13,148,136,0.12)',
      },
      borderRadius: { xl: '1rem', '2xl': '1.25rem' },
    },
  },
  plugins: [],
}
