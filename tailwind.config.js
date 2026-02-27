/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body:    ['var(--font-body)', 'sans-serif'],
      },
      colors: {
        bg:      'var(--bg)',
        s1:      'var(--s1)',
        s2:      'var(--s2)',
        s3:      'var(--s3)',
        border:  'var(--border)',
        text:    'var(--text)',
        soft:    'var(--soft)',
        muted:   'var(--muted)',
        accent:  'var(--accent)',
        'accent-l': 'var(--accent-l)',
        'accent-d': 'var(--accent-d)',
        gold:    '#C9A96E',
        green:   '#6FCF97',
        blue:    '#7EB8F7',
        red:     '#F07070',
        purple:  '#B8A8F0',
      },
      borderRadius: {
        card: '16px',
        pill: '999px',
      },
      animation: {
        'fade-up':    'fadeUp 0.5s ease both',
        'fade-in':    'fadeIn 0.4s ease both',
        'slide-in':   'slideIn 0.4s ease both',
        'scale-in':   'scaleIn 0.3s ease both',
        'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
        'shimmer':    'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeUp:    { from: { opacity: '0', transform: 'translateY(12px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        fadeIn:    { from: { opacity: '0' }, to: { opacity: '1' } },
        slideIn:   { from: { opacity: '0', transform: 'translateX(-8px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
        scaleIn:   { from: { opacity: '0', transform: 'scale(0.95)' }, to: { opacity: '1', transform: 'scale(1)' } },
        pulseGlow: { '0%,100%': { boxShadow: '0 4px 20px var(--accent-glow)' }, '50%': { boxShadow: '0 4px 36px var(--accent-glow-bright)' } },
        shimmer:   { from: { backgroundPosition: '200% center' }, to: { backgroundPosition: '-200% center' } },
      },
    },
  },
  plugins: [],
}
