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
			 * COLOR SYSTEM — Semantic, WCAG AA compliant
			 *
			 * primary-700 (#15803D) on white  → 5.1:1  ✅ AA (buttons, text)
			 * primary-800 (#166534) on white  → 7.2:1  ✅ AAA (emphasis text)
			 * primary-600 (#16A34A) on white  → 3.3:1  ✅ AA for large/bold text only
			 *
			 * neutral-600 (#475569) on white  → 7.7:1  ✅ AAA (body text)
			 * neutral-900 (#0F172A) on white  → 18:1   ✅ AAA (headings)
			 *
			 * white on neutral-900            → 18:1   ✅ AAA (footer / dark sections)
			 * white on primary-700            → 5.1:1  ✅ AA  (primary button text)
			 */
			colors: {
				primary: {
					50: "#F0FDF4",
					100: "#DCFCE7",
					200: "#BBF7D0",
					300: "#86EFAC",
					400: "#4ADE80",
					500: "#22C55E",
					600: "#16A34A", // accent / large decorative text
					700: "#15803D", // MAIN: buttons bg, small text on white ✅
					800: "#166534", // hover state / emphasis text ✅
					900: "#14532D", // active/pressed ✅
				},
				neutral: {
					0: "#FFFFFF",
					50: "#F8FAFC",
					100: "#F1F5F9",
					200: "#E2E8F0",
					300: "#CBD5E1",
					400: "#94A3B8",
					500: "#64748B",
					600: "#475569", // body text – 7.7:1 on white ✅
					700: "#334155",
					800: "#1E293B",
					900: "#0F172A", // headings – 18:1 on white ✅
				},
				amber: {
					50: "#FFFBEB",
					100: "#FEF3C7",
					400: "#FBBF24",
					500: "#F59E0B",
					600: "#D97706",
					700: "#B45309",
				},
			},

			fontFamily: {
				sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
			},

			fontSize: {
				xs: ["0.75rem", { lineHeight: "1rem" }],
				sm: ["0.875rem", { lineHeight: "1.375rem" }],
				base: ["1rem", { lineHeight: "1.625rem" }],
				md: ["1.125rem", { lineHeight: "1.75rem" }],
				lg: ["1.25rem", { lineHeight: "1.875rem" }],
				xl: ["1.5rem", { lineHeight: "2rem" }],
				"2xl": ["1.875rem", { lineHeight: "2.25rem" }],
				"3xl": ["2.25rem", { lineHeight: "2.625rem" }],
				"4xl": ["3rem", { lineHeight: "1.1" }],
				"5xl": ["3.75rem", { lineHeight: "1.05" }],
				"6xl": ["4.5rem", { lineHeight: "1" }],
			},

			/**
			 * ELEVATION / SHADOW SYSTEM
			 * Provides clear depth hierarchy without gradients
			 */
			boxShadow: {
				xs: "0 1px 2px 0 rgb(0 0 0 / 0.04)",
				sm: "0 1px 3px 0 rgb(0 0 0 / 0.07), 0 1px 2px -1px rgb(0 0 0 / 0.07)",
				DEFAULT:
					"0 2px 6px 0 rgb(0 0 0 / 0.09), 0 1px 3px -1px rgb(0 0 0 / 0.06)",
				md: "0 4px 10px -1px rgb(0 0 0 / 0.10), 0 2px 5px -2px rgb(0 0 0 / 0.07)",
				lg: "0 10px 20px -3px rgb(0 0 0 / 0.10), 0 4px 8px -4px rgb(0 0 0 / 0.07)",
				xl: "0 20px 30px -5px rgb(0 0 0 / 0.10), 0 8px 12px -6px rgb(0 0 0 / 0.06)",
				navbar: "0 2px 8px 0 rgb(0 0 0 / 0.08)",
				card: "0 2px 8px 0 rgb(0 0 0 / 0.07), 0 1px 3px -1px rgb(0 0 0 / 0.04)",
				"card-md":
					"0 6px 18px -2px rgb(0 0 0 / 0.10), 0 2px 6px -2px rgb(0 0 0 / 0.06)",
				none: "none",
			},

			screens: {
				xs: "400px",
				sm: "640px",
				md: "768px",
				lg: "1024px",
				xl: "1280px",
				"2xl": "1536px",
			},

			maxWidth: {
				container: "1200px",
			},

			borderRadius: {
				xl: "0.75rem",
				"2xl": "1rem",
				"3xl": "1.5rem",
				"4xl": "2rem",
			},

			spacing: {
				18: "4.5rem",
				22: "5.5rem",
			},
		},
	},
	plugins: [],
};
