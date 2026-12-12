// Merge into tailwind.config. fontSize is a full replacement so text-sm and friends do not exist.
module.exports = {
  theme: {
    fontSize: {
      xs: ['12px', '16px'],
      base: ['14px', '20px'],
      md: ['16px', '24px'],
      lg: ['18px', '28px'],
      xl: ['22px', '28px'],
      '2xl': ['28px', '34px'],
      '3xl': ['36px', '40px'],
      '4xl': ['44px', '46px'],
      '5xl': ['56px', '56px'],
      '6xl': ['72px', '72px'],
    },
    extend: {
      colors: {
        canvas: '#0A0B0D',
        fg: '#ECEDEE',
        accent: { DEFAULT: '#FF5A1F', hover: '#FF7A45' },
        surface: '#121418',
        line: { DEFAULT: '#1E2127', strong: '#2E333B' },
        muted: '#9AA1AB',
        stage: '#DFE2E5',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
};
