/**
 * Brand configuration — semua nilai dibaca dari environment variables.
 * Untuk mengganti branding, edit file .env.local (jangan commit ke git).
 * Lihat .env.example untuk daftar variabel yang tersedia.
 *
 * PENTING: gunakan dot-notation langsung (bukan bracket/variable key) agar
 * Next.js bisa mengganti nilai NEXT_PUBLIC_* saat build untuk client bundle.
 */

export const BRAND = {
	name: process.env.NEXT_PUBLIC_BRAND_NAME ?? "Nama Brand",
	tagline:
		process.env.NEXT_PUBLIC_BRAND_TAGLINE ??
		"Layanan transportasi cepat, nyaman, dan terpercaya.",
	whatsapp: process.env.NEXT_PUBLIC_BRAND_WHATSAPP ?? "628xxxxxxxxxx",
	phone: process.env.NEXT_PUBLIC_BRAND_PHONE ?? "08x-xxxx-xxxx",
	email: process.env.NEXT_PUBLIC_BRAND_EMAIL ?? "email@namabrand.com",
	logo: process.env.NEXT_PUBLIC_BRAND_LOGO ?? "/hilink-logo.svg",
	startingPrice:
		process.env.NEXT_PUBLIC_BRAND_STARTING_PRICE ?? "Rp.100.000,00",
	servingAreas: (
		process.env.NEXT_PUBLIC_BRAND_SERVING_AREAS ??
		"Kota A,Kota B,Kota C,Dan Sekitarnya"
	).split(","),
	yearFounded: process.env.NEXT_PUBLIC_BRAND_YEAR_FOUNDED ?? "2024",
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
