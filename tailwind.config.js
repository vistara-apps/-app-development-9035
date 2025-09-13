/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220, 90%, 50%)',
        secondary: 'hsl(150, 60%, 40%)',
        accent: 'hsl(45, 100%, 50%)',
        success: 'hsl(120, 70%, 40%)',
        warning: 'hsl(45, 100%, 50%)',
        error: 'hsl(0, 80%, 50%)',
        background: 'hsl(210, 10%, 98%)',
        surface: 'hsl(0, 0%, 100%)',
      },
      borderRadius: {
        'xs': '6px',
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(210,10%,20%,0.12)',
        'popover': '0 16px 48px hsla(210,10%,20%,0.16)',
      },
      fontFamily: {
        'mono': ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', '"Liberation Mono"', '"Courier New"', 'monospace'],
      },
      transitionTimingFunction: {
        'custom': 'cubic-bezier(0.22,1,0.36,1)',
      },
      transitionDuration: {
        'fast': '150ms',
        'base': '250ms',
        'slow': '400ms',
      },
    },
  },
  plugins: [],
}