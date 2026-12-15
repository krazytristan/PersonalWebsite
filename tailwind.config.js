// tailwind.config.js
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        brand: {
          bg: "var(--brand-bg)",
          surface: "var(--brand-surface)",
          card: "var(--brand-card)",
          cardHover: "var(--brand-card-hover)",
          primary: "var(--brand-primary)",
          primaryHover: "var(--brand-primary-hover)",
          onPrimary: "var(--brand-on-primary)",
          primaryLight: "rgba(var(--brand-primary-rgb), 0.12)",
          secondary: "var(--brand-secondary)",
          accent: "var(--brand-accent)",
          cyan: "var(--brand-cyan)",
          text: "var(--brand-text)",
          secondaryText: "var(--brand-text-secondary)",
          muted: "var(--brand-muted)",
          border: "var(--brand-border)",
          subtle: "var(--brand-subtle)",
        },
        surface: {
          DEFAULT: "var(--brand-surface)",
          soft: "var(--brand-card)",
          dark: "#07090E",
        },
        text: {
          primary: "var(--brand-text)",
          inverse: "var(--brand-inverse)",
          muted: "var(--brand-muted)",
        },
      },
      boxShadow: {
        'glow-primary': '0 0 38px -5px rgba(var(--brand-primary-rgb), 0.42)',
        'glow-cyan': '0 0 35px -5px rgba(var(--brand-accent-rgb), 0.35)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.35)',
        'card': '0 12px 32px -10px rgba(0, 0, 0, 0.45)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3.5s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
        'marquee-left': 'marqueeLeft 34s linear infinite',
        'marquee-right': 'marqueeRight 38s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.45', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.04)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        marqueeLeft: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeRight: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      },
    },
  },
  plugins: [],
};
