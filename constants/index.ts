// NAVIGATION
export const NAV_LINKS = [
	{ href: "/", key: "home", label: "Home" },
	{
		href: "#kenapa-harus-kami",
		key: "kenapa_harus_kami",
		label: "Kenapa Harus Kami?",
	},
	{ href: "#layanan", key: "layanan", label: "Layanan" },
	{ href: "#rute", key: "rute", label: "Rute" },
	{ href: "#contact", key: "contact_us", label: "Hubungi Kami" },
];

// CAMP SECTION
export const PEOPLE_URL = [
	"/person-1.png",
	"/person-2.png",
	"/person-3.png",
	"/person-4.png",
];

// FEATURES SECTION

export const FEATURES = [
	{
		title: "Reguler",
		icon: "reguler.png",
		variant: "green",
		description: "Pernjalanan dengan biaya terjangkau",
		price: "Rp.200.000,00",
	},
	{
		title: "Delivery",
		icon: "delivery.jpg",
		variant: "green",
		description: "Kirim barang atau dokumen dengan cepat dan aman",
		price: "Rp.150.000,00",
	},
	{
		title: "Rental",
		icon: "rental.png",
		variant: "green",
		description: "Sewa mobil dengan tarif harian",
		price: "Rp.400.000,00",
	},
	{
		title: "Carter",
		icon: "carter.png",
		variant: "orange",
		description: "Sewa mobil dengan supir untuk jangka waktu tertentu",
		price: "Rp.600.000,00",
	},
];

// ROUTES SECTION
export const ROUTES = [
	{
		from: "Balikpapan",
		to: "Samarinda",
		duration: "2 jam 30 menit",
		distance: "120 km",
	},
	{
		from: "Balikpapan",
		to: "Bontang",
		duration: "3 jam 15 menit",
		distance: "180 km",
	},
	{
		from: "Samarinda",
		to: "IKN",
		duration: "1 jam 45 menit",
		distance: "85 km",
	},
	{
		from: "Balikpapan",
		to: "Tanah Grogot",
		duration: "4 jam 20 menit",
		distance: "250 km",
	},
];

// FOOTER SECTION
export const FOOTER_LINKS = [
	{
		title: "Tentang Kami",
		links: [
			"Profil Perusahaan",
			"Karir",
			"Kebijakan Privasi",
			"Syarat & Ketentuan",
			"Hubungi Kami",
		],
	},
	{
		title: "Layanan",
		links: ["Reguler", "Delivery", "Rental", "Carter"],
	},
];

export const FOOTER_CONTACT_INFO = {
	title: "Contact Us",
	links: [
		{ label: "Admin Officer", value: "—" },
		{ label: "Email Officer", value: "—" },
	],
};

export const SOCIALS = {
	title: "Social",
	links: [
		"/facebook.svg",
		"/instagram.svg",
		"/twitter.svg",
		"/youtube.svg",
		"/wordpress.svg",
	],
};
