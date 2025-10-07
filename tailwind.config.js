/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'cream-light': '#F5F1E8',
        'emerald-vibrant': '#10B981',
        'coral-intense': '#FF6B6B',
        'orchid-deep': '#9333EA',
        'orchid-700': '#7E22CE',
        'graphite': '#2D3748',
        'emerald-50': '#ECFDF5',
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        montserrat: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
