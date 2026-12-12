/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './styles/**/*.{css}',
  ],
  darkMode: ['class'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0B0B0A',
        'off-white': '#F1EFE9',
        'signal-orange': '#FF5A1F',
        concrete: '#77746F',
        'concrete-grey': '#77746F',
        graphite: '#242321',
        bone: '#F1EFE9',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      spacing: {
        brutal: {
          1: '0.25rem',
          2: '0.5rem',
          3: '1rem',
          4: '1.5rem',
          5: '2rem',
          6: '3rem',
          8: '4rem',
          10: '6rem',
          12: '8rem',
          16: '12rem',
          20: '16rem',
          24: '20rem',
          32: '32rem',
        },
      },
      container: {
        center: true,
        padding: '2rem',
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
          '2xl': '1536px',
        },
      },
      animation: {
        'blob': 'blob 10s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'grain': 'grain 8s steps(10) infinite',
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '30%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '50%': { transform: 'translate(50px, 25px) scale(0.9)' },
          '70%': { transform: 'translate(-30px, 10px) scale(1.05)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeInUp: {
          from: { opacity: 0, transform: 'translateY(30px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        slideUp: {
          from: { opacity: 0, transform: 'translateY(20px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        grain: {
          '0%, 100%': { opacity: 0.035 },
          '10%, 30%, 50%, 70%, 90%': { opacity: 0.04 },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}

export default config