/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', '"Inter Fallback"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Inter Tight"', '"Inter Tight Fallback"', '"Inter"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', '"Instrument Serif Fallback"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', '"JetBrains Mono Fallback"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        paper: '#F4F2EC',
        'stone-surface': '#EAE6DC',
        cream: '#FAF9F5',
        ink: '#141413',
        'ink-muted': '#5A5852',
        'ink-soft': '#A3A098',
        'ink-faint': '#D6D3CC',
        charcoal: '#121211',
        'charcoal-raised': '#181817',
        'charcoal-frame': '#1C1C1B',
        'cream-dim': '#E6E3DC',
        accent: '#B8432A',
        'accent-soft': '#E6A48E',
        'accent-strong': '#D95B3E',
        success: '#1F6F4A',
      },
    },
  },
  plugins: [],
};
