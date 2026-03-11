/**
 * Data Configuration — Edit file ini untuk mengubah data rute, layanan, dan kota.
 *
 * CARA MENGUBAH DATA:
 * - Tambah/hapus kota di CITIES
 * - Tambah/ubah rute di ROUTES (distanceKm, durationMin, pricePerCar, pricePerSeat)
 * - Tambah/ubah layanan di SERVICES
 */

// =========================================================
// TIPE DATA
// =========================================================

export type Route = {
	from: string;
	to: string;
	distanceKm: number; // jarak dalam kilometer
	durationMin: number; // estimasi perjalanan dalam menit
	pricePerCar: number; // harga carter 1 mobil (Rupiah)
	pricePerSeat: number; // harga per kursi / per orang (Rupiah)
};

export type Service = {
	id: string;
	name: string;
	shortDesc: string;
	details: string[];
	priceLabel: string;
	waMessage: string; // pesan WhatsApp default untuk layanan ini
	icon: string; // emoji icon
	isPopular?: boolean;
};

// =========================================================
// DAFTAR KOTA YANG DILAYANI
// Tambah atau hapus kota sesuai jangkauan layanan
// =========================================================
export const CITIES: string[] = [
	"Balikpapan",
	"Samarinda",
	"Bontang",
	"Tanah Grogot",
	"Penajam",
	"IKN (Nusantara)",
	"Tenggarong",
	"Paser",
];

// =========================================================
// DATA RUTE
// Rute bersifat dua arah — sistem otomatis cek A→B dan B→A
// =========================================================
export const ROUTES: Route[] = [
	{
		from: "Balikpapan",
		to: "Samarinda",
		distanceKm: 120,
		durationMin: 150,
		pricePerCar: 500_000,
		pricePerSeat: 90_000,
	},
	{
		from: "Balikpapan",
		to: "Bontang",
		distanceKm: 200,
		durationMin: 195,
		pricePerCar: 750_000,
		pricePerSeat: 130_000,
	},
	{
		from: "Balikpapan",
		to: "Tanah Grogot",
		distanceKm: 250,
		durationMin: 260,
		pricePerCar: 900_000,
		pricePerSeat: 160_000,
	},
	{
		from: "Balikpapan",
		to: "Penajam",
		distanceKm: 45,
		durationMin: 60,
		pricePerCar: 250_000,
		pricePerSeat: 50_000,
	},
	{
		from: "Balikpapan",
		to: "IKN (Nusantara)",
		distanceKm: 85,
		durationMin: 105,
		pricePerCar: 350_000,
		pricePerSeat: 70_000,
	},
	{
		from: "Balikpapan",
		to: "Paser",
		distanceKm: 210,
		durationMin: 240,
		pricePerCar: 800_000,
		pricePerSeat: 140_000,
	},
	{
		from: "Samarinda",
		to: "Bontang",
		distanceKm: 120,
		durationMin: 120,
		pricePerCar: 450_000,
		pricePerSeat: 80_000,
	},
	{
		from: "Samarinda",
		to: "IKN (Nusantara)",
		distanceKm: 90,
		durationMin: 110,
		pricePerCar: 380_000,
		pricePerSeat: 75_000,
	},
	{
		from: "Samarinda",
		to: "Tenggarong",
		distanceKm: 45,
		durationMin: 55,
		pricePerCar: 200_000,
		pricePerSeat: 45_000,
	},
	{
		from: "Bontang",
		to: "Tenggarong",
		distanceKm: 140,
		durationMin: 150,
		pricePerCar: 500_000,
		pricePerSeat: 90_000,
	},
];

// =========================================================
// DATA LAYANAN
// =========================================================
export const SERVICES: Service[] = [
	{
		id: "travel",
		name: "Travel Reguler",
		shortDesc: "Perjalanan antar kota, bayar per kursi.",
		details: [
			"Bayar per kursi / per orang",
			"Jadwal keberangkatan tetap",
			"AC, bersih & nyaman",
			"Berbagi armada dengan penumpang lain",
		],
		priceLabel: "Mulai Rp50.000/orang",
		waMessage:
			"Halo, saya ingin pesan *Travel Reguler*. Boleh info jadwal dan rute tersedia?",
		icon: "🚐",
	},
	{
		id: "carter",
		name: "Carter / Antar Jemput",
		shortDesc: "Sewa 1 mobil penuh untuk rombongan atau perjalanan privat.",
		details: [
			"Sewa 1 mobil penuh (privat)",
			"Fleksibel waktu & titik jemput",
			"Kapasitas hingga 7 penumpang",
			"Cocok untuk keluarga & rombongan",
		],
		priceLabel: "Mulai Rp200.000/mobil",
		waMessage:
			"Halo, saya ingin pesan *Carter / Antar Jemput*. Mohon info ketersediaan.",
		icon: "🚗",
		isPopular: true,
	},
	{
		id: "rental",
		name: "Rental Harian",
		shortDesc: "Sewa mobil per hari, bebas berkeliling.",
		details: [
			"Sewa 1–7 hari (bisa lebih)",
			"Pilihan dengan/tanpa sopir",
			"Armada terawat & berasuransi",
			"Bisa pinjam atau antar balik",
		],
		priceLabel: "Mulai Rp400.000/hari",
		waMessage:
			"Halo, saya ingin *Rental Harian*. Boleh info unit tersedia dan harga per harinya?",
		icon: "🔑",
	},
	{
		id: "delivery",
		name: "Jasa Pengiriman",
		shortDesc: "Kirim barang & dokumen antar kota, cepat dan aman.",
		details: [
			"Estimasi biaya transparan",
			"Update pengiriman via WhatsApp",
			"Cocok barang & dokumen penting",
			"Aman & terpercaya",
		],
		priceLabel: "Mulai Rp50.000",
		waMessage:
			"Halo, saya ingin mengirim barang via *Jasa Pengiriman*. Tolong info tarif dan prosedurnya.",
		icon: "📦",
	},
];

// =========================================================
// HELPERS — Jangan ubah bagian ini
// =========================================================

/**
 * Cari data rute berdasarkan kota asal & tujuan.
 * Otomatis mendukung dua arah (A→B atau B→A).
 */
export function findRoute(from: string, to: string): Route | undefined {
	return ROUTES.find(
		(r) => (r.from === from && r.to === to) || (r.from === to && r.to === from),
	);
}

/** Format menit menjadi teks durasi (misal: 2 jam 30 menit) */
export function formatDuration(minutes: number): string {
	const h = Math.floor(minutes / 60);
	const m = minutes % 60;
	if (h === 0) return `${m} menit`;
	if (m === 0) return `${h} jam`;
	return `${h} jam ${m} menit`;
}

/** Format angka rupiah (misal: Rp 500.000) */
export function formatPrice(price: number): string {
	return new Intl.NumberFormat("id-ID", {
		style: "currency",
		currency: "IDR",
		minimumFractionDigits: 0,
		maximumFractionDigits: 0,
	}).format(price);
}
