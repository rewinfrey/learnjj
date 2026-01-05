/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			fontFamily: {
				mono: ['JetBrains Mono', 'Fira Code', 'Menlo', 'Monaco', 'Consolas', 'monospace']
			},
			colors: {
				terminal: {
					bg: '#1a1b26',
					fg: '#a9b1d6',
					green: '#9ece6a',
					yellow: '#e0af68',
					blue: '#7aa2f7',
					magenta: '#bb9af7',
					cyan: '#7dcfff',
					red: '#f7768e'
				}
			}
		}
	},
	plugins: [require('@tailwindcss/typography')]
};
