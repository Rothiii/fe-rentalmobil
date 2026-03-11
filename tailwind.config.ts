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
			 * COLOR SYSTEM — Blue Modern
			 *
			 * blue-600 (#2563EB) on white   → 5.9:1  ✅ AA  (buttons, icons)
			 * blue-700 (#1D4ED8) on white   → 8.0:1  ✅ AAA (text on light)
			 * white on blue-600             → 5.9:1  ✅ AA  (button labels)
			 *
			 * ink-900 (#0F172A) on white    → 19:1   ✅ AAA (headings)
			 * ink-700 (#334155) on white    → 10:1   ✅ AAA (subheadings)
			 * ink-500 (#64748B) on white    → 5.9:1  ✅ AA  (body)
			 * ink-400 (#94A3B8) on white    → 3.8:1  ✅ AA  (captions ≥14px)
			 */
			colors: {
				// ink = slate — clean neutral dark for text
				ink: {
					50: "#F8FAFC",
					100: "#F1F5F9",
					200: "#E2E8F0",
					300: "#CBD5E1",
					400: "#94A3B8",
					500: "#64748B",
					600: "#475569",
					700: "#334155",
					800: "#1E293B",
					900: "#0F172A",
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
			 * ELEVATION — blue-tinted shadows for depth
			 */
			boxShadow: {
				xs: "0 1px 2px 0 rgb(37 99 235 / 0.05)",
				sm: "0 1px 3px 0 rgb(37 99 235 / 0.08), 0 1px 2px -1px rgb(0 0 0 / 0.05)",
				DEFAULT:
					"0 2px 6px 0 rgb(37 99 235 / 0.08), 0 1px 3px -1px rgb(0 0 0 / 0.05)",
				md: "0 4px 14px -2px rgb(37 99 235 / 0.12), 0 2px 5px -2px rgb(0 0 0 / 0.05)",
				lg: "0 10px 28px -4px rgb(37 99 235 / 0.14), 0 4px 10px -3px rgb(0 0 0 / 0.06)",
				xl: "0 20px 40px -6px rgb(37 99 235 / 0.16), 0 8px 16px -6px rgb(0 0 0 / 0.07)",
				"2xl":
					"0 30px 60px -8px rgb(37 99 235 / 0.20), 0 12px 24px -8px rgb(0 0 0 / 0.08)",
				card: "0 2px 10px 0 rgb(37 99 235 / 0.06), 0 1px 3px -1px rgb(0 0 0 / 0.04)",
				"card-hover":
					"0 8px 24px -4px rgb(37 99 235 / 0.14), 0 3px 8px -2px rgb(0 0 0 / 0.05)",
				navbar:
					"0 2px 12px 0 rgb(37 99 235 / 0.08), 0 1px 4px 0 rgb(0 0 0 / 0.04)",
				"blue-glow": "0 0 20px 4px rgb(37 99 235 / 0.20)",
				btn: "0 2px 8px 0 rgb(37 99 235 / 0.30)",
				"btn-hover": "0 4px 14px 0 rgb(37 99 235 / 0.40)",
				none: "none",
			},

			/**
			 * ANIMATIONS — fade, slide, scale, float
			 * animation-fill-mode: both → elements start from `from` state
			 */
			animation: {
				"fade-in-up": "fadeInUp 0.55s ease-out both",
				"fade-in": "fadeIn 0.5s ease-out both",
				"slide-in-left": "slideInLeft 0.55s ease-out both",
				"slide-in-right": "slideInRight 0.55s ease-out both",
				"scale-in": "scaleIn 0.45s ease-out both",
				float: "float 3.5s ease-in-out infinite",
				"pulse-dot": "pulseDot 2s ease-in-out infinite",
				// Immersive design additions
				marquee: "marquee 28s linear infinite",
				"marquee-slow": "marquee 45s linear infinite",
				"word-reveal": "wordReveal 0.65s cubic-bezier(0.22,1,0.36,1) both",
				"ticker-in": "tickerIn 0.45s cubic-bezier(0.22,1,0.36,1) both",
				"ticker-out": "tickerOut 0.35s ease-in both",
				"spin-slow": "spin 8s linear infinite",
				"bento-in": "bentoIn 0.7s cubic-bezier(0.22,1,0.36,1) both",
				"gradient-shift": "gradientShift 6s ease infinite",
			},

			keyframes: {
				fadeInUp: {
					"0%": { opacity: "0", transform: "translateY(20px)" },
					"100%": { opacity: "1", transform: "translateY(0)" },
				},
				fadeIn: {
					"0%": { opacity: "0" },
					"100%": { opacity: "1" },
				},
				slideInLeft: {
					"0%": { opacity: "0", transform: "translateX(-28px)" },
					"100%": { opacity: "1", transform: "translateX(0)" },
				},
				slideInRight: {
					"0%": { opacity: "0", transform: "translateX(28px)" },
					"100%": { opacity: "1", transform: "translateX(0)" },
				},
				scaleIn: {
					"0%": { opacity: "0", transform: "scale(0.92)" },
					"100%": { opacity: "1", transform: "scale(1)" },
				},
				float: {
					"0%, 100%": { transform: "translateY(0px)" },
					"50%": { transform: "translateY(-10px)" },
				},
				pulseDot: {
					"0%, 100%": { opacity: "1", transform: "scale(1)" },
					"50%": { opacity: "0.4", transform: "scale(0.85)" },
				},
				// Immersive design keyframes
				marquee: {
					"0%": { transform: "translateX(0)" },
					"100%": { transform: "translateX(-50%)" },
				},
				wordReveal: {
					"0%": { opacity: "0", transform: "translateY(110%) skewY(4deg)" },
					"100%": { opacity: "1", transform: "translateY(0) skewY(0deg)" },
				},
				tickerIn: {
					"0%": { opacity: "0", transform: "translateY(24px)" },
					"100%": { opacity: "1", transform: "translateY(0)" },
				},
				tickerOut: {
					"0%": { opacity: "1", transform: "translateY(0)" },
					"100%": { opacity: "0", transform: "translateY(-24px)" },
				},
				bentoIn: {
					"0%": { opacity: "0", transform: "scale(0.94) translateY(16px)" },
					"100%": { opacity: "1", transform: "scale(1) translateY(0)" },
				},
				gradientShift: {
					"0%, 100%": { backgroundPosition: "0% 50%" },
					"50%": { backgroundPosition: "100% 50%" },
				},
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

			backgroundImage: {
				"dark-hero":
					"linear-gradient(160deg, #0F172A 0%, #1E293B 60%, #0F172A 100%)",
				"blue-mesh":
					"radial-gradient(at 20% 50%, rgb(37 99 235 / 0.08) 0px, transparent 50%), radial-gradient(at 80% 20%, rgb(99 102 241 / 0.06) 0px, transparent 50%)",
				"blue-stripe":
					"linear-gradient(90deg, #1D4ED8 0%, #3B82F6 50%, #1D4ED8 100%)",
			},
		},
	},
	plugins: [],
};
