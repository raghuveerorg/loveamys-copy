/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        // Fraunces — soft variable serif, used for headings and the wordmark.
        display: ['var(--font-display)', 'Georgia', 'Times New Roman', 'serif'],
        // Inter — body and UI. Renders the rupee sign correctly.
        sans: ['var(--font-body)', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        /**
         * Brand ramp. The contrast figures below are measured, not estimated.
         * Use each colour only in the role written next to it — the previous
         * ramp put `primary` on buttons and links, where it measured 3.96:1
         * and failed WCAG AA.
         */
        brand: {
          cream:   '#FAF5EF', // page background
          light:   '#F0E8DC', // hover / badge / soft panel background
          gold:    '#C9A882', // BORDERS AND DIVIDERS ONLY — 2.06:1 on cream, never text
          primary: '#A07850', // large decorative fills only — 3.96:1, never text or buttons
          action:  '#6B4F35', // buttons + links — 7.51:1 on white, 6.93:1 on cream
          dark:    '#7A5C3E', // body text — 6.13:1 on white
          deep:    '#4A352D', // headings — 10.54:1 on cream

          // Accents. The palette guide allocates 15% to these; they were unused.
          coral:    '#E87A5A', // decorative rules, dots, rings — never a text background
          sun:      '#F1B544', // announcement bar — brand-deep on it = 6.22:1
          sage:     '#8EB47C', // tints only, e.g. bg-brand-sage/25
          sageDeep: '#4F7A3C', // WhatsApp / eggless CTAs — white on it = 5.02:1
          rose:     '#D49B7A', // soft panels — brand-deep on it = 4.77:1
        },
      },
      maxWidth: {
        prose: '68ch',
      },
    },
  },
  plugins: [],
}
