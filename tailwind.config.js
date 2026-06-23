/** @type {import('tailwindcss').Config} */
const { fontFamily } = require('tailwindcss/defaultTheme')
module.exports = {
  darkMode: ['class'],
  content: ['./src/pages/**/*.{js,ts,jsx,tsx,mdx}','./src/components/**/*.{js,ts,jsx,tsx,mdx}','./src/app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: { 50:'#f0fdf4',100:'#dcfce7',200:'#bbf7d0',300:'#86efac',400:'#4ade80',500:'#16a34a',600:'#15803d',700:'#166534',800:'#14532d',900:'#052e16', DEFAULT:'#16a34a', foreground:'#ffffff' },
        accent:  { DEFAULT:'#f59e0b', foreground:'#1a1a1a' },
        dark:    { DEFAULT:'#111111' },
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        border: 'hsl(var(--border))',
        input:  'hsl(var(--input))',
        ring:   'hsl(var(--ring))',
        muted:  { DEFAULT:'hsl(var(--muted))', foreground:'hsl(var(--muted-foreground))' },
      },
      fontFamily: { sans: ['var(--font-plus-jakarta)', ...fontFamily.sans] },
      borderRadius: { lg:'var(--radius)', md:'calc(var(--radius) - 2px)', sm:'calc(var(--radius) - 4px)' },
      boxShadow: { card:'0 1px 3px 0 rgb(0 0 0 / 0.1)', 'card-md':'0 4px 6px -1px rgb(0 0 0 / 0.1)', green:'0 4px 14px 0 rgb(22 163 74 / 0.4)' },
      screens: { xs:'375px' },
      keyframes: {
        shimmer: { '0%':{ backgroundPosition:'-200% 0' }, '100%':{ backgroundPosition:'200% 0' } },
        'fade-in-up': { from:{ opacity:'0', transform:'translateY(10px)' }, to:{ opacity:'1', transform:'translateY(0)' } },
      },
      animation: { shimmer:'shimmer 2s linear infinite', 'fade-in-up':'fade-in-up 0.4s ease-out' },
      fontSize: { '2xs': ['0.625rem', { lineHeight: '0.875rem' }] },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
    require('@tailwindcss/typography'),
    function({ addUtilities }) {
      addUtilities({
        '.pb-safe': { paddingBottom:'env(safe-area-inset-bottom)' },
        '.scrollbar-hide': { '-ms-overflow-style':'none','scrollbar-width':'none','&::-webkit-scrollbar':{display:'none'} },
        '.touch-manipulation': { 'touch-action':'manipulation' },
        '.tap-highlight-none': { '-webkit-tap-highlight-color':'transparent' },
      })
    },
  ],
}
