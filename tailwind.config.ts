import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#363C43',
        'darker-bg': '#1E1E1E',
        'tab-active': '#28292F',
      },
      boxShadow: {
        'widget': '5px 5px 10px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
}
export default config
