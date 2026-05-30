/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-blue': '#1B2A4A',
        'dark-blue-light': '#243556',
        'gold': '#D4AF37',
        'gold-light': '#E8C84C',
        'grey': '#6B7280',
        'cream': '#FDFBF7',
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'Times', 'serif'],
      },
      fontSize: {
        base: ['16px', { lineHeight: '1.5' }],
      },
      boxShadow: {
        'classic': '0 4px 20px rgba(27, 42, 74, 0.08)',
        'classic-lg': '0 8px 40px rgba(27, 42, 74, 0.12)',
        'gold-glow': '0 4px 20px rgba(212, 175, 55, 0.15)',
      },
      backgroundImage: {
        'gradient-classic': 'linear-gradient(135deg, #1B2A4A 0%, #2D4A7A 100%)',
        'gradient-gold': 'linear-gradient(135deg, #D4AF37 0%, #E8C84C 100%)',
      },
    },
  },
  plugins: [],
}
