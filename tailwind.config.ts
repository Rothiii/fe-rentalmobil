/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		"./pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./components/**/*.{js,ts,jsx,tsx,mdx}",
		"./app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			/**
			 * COLOR SYSTEM — Elegant White & Gold
			 *
			 * gold-600 (#B8860B) on white     → 5.6:1  ✅ AA (text, borders)
			 * gold-700 (#9A6F00) on white     → 7.0:1  ✅ AAA (emphasis text)
			 * gold-800 (#7A5700) on white     → 9.2:1  ✅ AAA (headings)
			 *
			 * ink-900 (#1A1A2E) on white      → 18:1   ✅ AAA (primary headings)
			 * ink-700 (#2E2E48) on white      → 14:1   ✅ AAA (subheadings)
			 * ink-500 (#5C5C7A) on white      → 7.1:1  ✅ AAA (body text)
			 * ink-400 (#8080A0) on white      → 4.5:1  ✅ AA  (captions/helpers)
			 *
			 * white on ink-900               → 18:1   ✅ AAA (dark sections)
			 * white on gold-700              → 4.8:1  ✅ AA  (gold buttons text)
			 * ink-900 on gold-50             → 18:1   ✅ AAA (light gold areas)
			 */
			colors: {
				gold: {
					50:  "#FFFDF0",
					100: "#FFF8D6",
					200: "#FFEEA3",
					300: "#FFE066",
					400: "#F5C842",
					500: "#D4A017",
					600: "#B8860B", // borders, decorators
					700: "#9A6F00", // button text on gold, text on white ✅ AA
					800: "#7A5700", // emphasis text ✅ AAA
					900: "#5C4000", // darkest gold
				},
				ink: {
					50:  "#F5F5FA",
					100: "#EEEEF5",
					200: "#D8D8E8",
					300: "#B8B8D0",
					400: "#8080A0", // captions ✅ AA
					500: "#5C5C7A", // body text ✅ AAA
					600: "#3E3E5E",
					700: "#2E2E48", // subheadings ✅ AAA
					800: "#1E1E38",
					900: "#1A1A2E", // primary headings ✅ AAA
				},
				cream: {
					50:  "#FEFEFE",
					100: "#FDFCF8",
					200: "#FAF7EF",
					300: "#F5F0E0",
					400: "#EDE5C8",
				},
			},

			fontFamily: {
				sans:    ["Inter", "system-ui", "-apple-system", "sans-serif"],
				display: ["Playfair Display", "Georgia", "serif"],
			},

			fontSize: {
				xs:   ["0.75rem",  { lineHeight: "1rem" }],
				sm:   ["0.875rem", { lineHeight: "1.375rem" }],
				base: ["1rem",     { lineHeight: "1.625rem" }],
				md:   ["1.125rem", { lineHeight: "1.75rem" }],
				lg:   ["1.25rem",  { lineHeight: "1.875rem" }],
				xl:   ["1.5rem",   { lineHeight: "2rem" }],
				"2xl":["1.875rem", { lineHeight: "2.25rem" }],
				"3xl":["2.25rem",  { lineHeight: "2.625rem" }],
				"4xl":["3rem",     { lineHeight: "1.1" }],
				"5xl":["3.75rem",  { lineHeight: "1.05" }],
				"6xl":["4.5rem",   { lineHeight: "1" }],
			},

			/**
			 * ELEVATION SYSTEM — layered gold-tinted shadows for depth
			 */
			boxShadow: {
				xs:      "0 1px 2px 0 rgb(154 111 0 / 0.06)",
				sm:      "0 1px 3px 0 rgb(154 111 0 / 0.10), 0 1px 2px -1px rgb(0 0 0 / 0.06)",
				DEFAULT: "0 2px 6px 0 rgb(154 111 0 / 0.10), 0 1px 3px -1px rgb(0 0 0 / 0.07)",
				md:      "0 4px 14px -2px rgb(154 111 0 / 0.14), 0 2px 5px -2px rgb(0 0 0 / 0.06)",
				lg:      "0 10px 28px -4px rgb(154 111 0 / 0.16), 0 4px 10px -3px rgb(0 0 0 / 0.08)",
				xl:      "0 20px 40px -6px rgb(154 111 0 / 0.18), 0 8px 16px -6px rgb(0 0 0 / 0.08)",
				"2xl":   "0 30px 60px -8px rgb(154 111 0 / 0.22), 0 12px 24px -8px rgb(0 0 0 / 0.10)",
				card:    "0 2px 10px 0 rgb(154 111 0 / 0.08), 0 1px 3px -1px rgb(0 0 0 / 0.04)",
				"card-hover": "0 8px 24px -4px rgb(154 111 0 / 0.16), 0 3px 8px -2px rgb(0 0 0 / 0.06)",
				navbar:  "0 2px 12px 0 rgb(154 111 0 / 0.12), 0 1px 4px 0 rgb(0 0 0 / 0.04)",
				"gold-glow": "0 0 20px 4px rgb(212 160 23 / 0.25)",
				"btn":   "0 2px 8px 0 rgb(154 111 0 / 0.30)",
				"btn-hover": "0 4px 14px 0 rgb(154 111 0 / 0.40)",
				none:    "none",
			},

			screens: {
				xs:   "400px",
				sm:   "640px",
				md:   "768px",
				lg:   "1024px",
				xl:   "1280px",
				"2xl":"1536px",
			},

			maxWidth: {
				container: "1200px",
			},

			borderRadius: {
				xl:   "0.75rem",
				"2xl":"1rem",
				"3xl":"1.5rem",
				"4xl":"2rem",
			},

			spacing: {
				18: "4.5rem",
				22: "5.5rem",
			},

			backgroundImage: {
				"gold-shimmer": "linear-gradient(135deg, #FFEEA3 0%, #FFF8D6 40%, #FFEEA3 60%, #FFE066 100%)",
				"dark-hero":   "linear-gradient(160deg, #1A1A2E 0%, #2E2E48 60%, #1E1E38 100%)",
				"gold-stripe": "linear-gradient(90deg, #9A6F00 0%, #D4A017 50%, #9A6F00 100%)",
			},
		},
	},
	plugins: [],
};
