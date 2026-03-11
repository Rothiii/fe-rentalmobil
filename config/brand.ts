/**
 * Brand configuration — semua nilai dibaca dari environment variables.
 * Untuk mengganti branding, edit file .env.local (jangan commit ke git).
 * Lihat .env.example untuk daftar variabel yang tersedia.
 */

function env(key: string, fallback: string): string {
	return process.env[key] || fallback;
}

export const BRAND = {
	name: env("NEXT_PUBLIC_BRAND_NAME", "Nama Brand"),
	tagline: env(
		"NEXT_PUBLIC_BRAND_TAGLINE",
		"Layanan transportasi cepat, nyaman, dan terpercaya.",
	),
	whatsapp: env("NEXT_PUBLIC_BRAND_WHATSAPP", "628xxxxxxxxxx"),
	phone: env("NEXT_PUBLIC_BRAND_PHONE", "08x-xxxx-xxxx"),
	email: env("NEXT_PUBLIC_BRAND_EMAIL", "email@namabrand.com"),
	logo: env("NEXT_PUBLIC_BRAND_LOGO", "/hilink-logo.svg"),
	startingPrice: env("NEXT_PUBLIC_BRAND_STARTING_PRICE", "Rp.100.000,00"),
	servingAreas: env(
		"NEXT_PUBLIC_BRAND_SERVING_AREAS",
		"Kota A,Kota B,Kota C,Dan Sekitarnya",
	).split(","),
	yearFounded: env("NEXT_PUBLIC_BRAND_YEAR_FOUNDED", "2024"),
} as const;

/**
 * Build a WhatsApp URL with a pre-filled message.
 */
export function buildWhatsAppUrl(message: string): string {
	return `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WA_MESSAGE =
	`Halo, saya tertarik dengan layanan ${BRAND.name}. ` +
	`Bisa tolong berikan jadwal Travel/Jastip hari ini?`;
