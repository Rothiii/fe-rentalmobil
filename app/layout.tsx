import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BRAND } from "@/config/brand";

/* ──────────────────────────────────────────────────────────────
 * SEO METADATA
 * All values driven by BRAND config (via .env.local)
 * ────────────────────────────────────────────────────────────── */
export const metadata: Metadata = {
	metadataBase: new URL("https://travelkaltim.com"), // ganti dengan domain production

	title: {
		default: `${BRAND.name} — Transportasi Terpercaya Kalimantan Timur`,
		template: `%s | ${BRAND.name}`,
	},
	description: BRAND.tagline,

	keywords: [
		"travel kalimantan timur",
		"carter mobil balikpapan",
		"rental mobil samarinda",
		"antar jemput kaltim",
		"taxi carter balikpapan samarinda",
		"travel balikpapan bontang",
		"travel ikn nusantara",
		BRAND.name.toLowerCase(),
	],

	authors: [{ name: BRAND.name }],

	openGraph: {
		type: "website",
		locale: "id_ID",
		title: `${BRAND.name} — Transportasi Terpercaya Kalimantan Timur`,
		description: BRAND.tagline,
		siteName: BRAND.name,
	},

	twitter: {
		card: "summary_large_image",
		title: `${BRAND.name} — Transportasi Terpercaya Kalimantan Timur`,
		description: BRAND.tagline,
	},

	robots: {
		index: true,
		follow: true,
		googleBot: { index: true, follow: true },
	},

	alternates: {
		canonical: "/",
	},
};

/* ──────────────────────────────────────────────────────────────
 * STRUCTURED DATA — LocalBusiness (JSON-LD)
 * Helps Google understand the business type and location
 * ────────────────────────────────────────────────────────────── */
const jsonLd = {
	"@context": "https://schema.org",
	"@type": "LocalBusiness",
	"@id": "https://travelkaltim.com/#business",
	name: BRAND.name,
	description: BRAND.tagline,
	telephone: BRAND.phone,
	email: BRAND.email,
	address: {
		"@type": "PostalAddress",
		addressRegion: "Kalimantan Timur",
		addressCountry: "ID",
	},
	geo: {
		"@type": "GeoCoordinates",
		latitude: -1.2654,
		longitude: 116.8312,
	},
	url: "https://travelkaltim.com",
	openingHours: "Mo-Su 00:00-23:59",
	priceRange: "Rp50.000 – Rp900.000",
	serviceArea: BRAND.servingAreas.map((area) => ({
		"@type": "City",
		name: area,
	})),
	knowsAbout: [
		"Transportasi antar kota",
		"Carter mobil",
		"Rental mobil",
		"Jasa pengiriman",
	],
};

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="id">
			<head>
				<link rel="preconnect" href="https://fonts.googleapis.com" />
				<link
					rel="preconnect"
					href="https://fonts.gstatic.com"
					crossOrigin="anonymous"
				/>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
				/>
			</head>
			<body>
				<a
					href="#beranda"
					className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2
                     btn-gold-sm z-[100]"
				>
					Langsung ke konten utama
				</a>
				<Navbar />
				<main id="main-content">{children}</main>
				<Footer />
			</body>
		</html>
	);
}
