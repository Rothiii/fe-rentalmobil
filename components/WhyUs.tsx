const REASONS = [
	{
		icon: "🕐",
		title: "Layanan 24 Jam",
		desc: "Siap melayani kapan saja — siang maupun malam, hari kerja maupun akhir pekan.",
	},
	{
		icon: "💰",
		title: "Harga Transparan",
		desc: "Estimasi harga bisa dilihat sebelum pesan. Tidak ada biaya tersembunyi.",
	},
	{
		icon: "🚗",
		title: "Armada Terawat",
		desc: "Kendaraan rutin diservis, AC dingin, bersih, dan layak jalan setiap saat.",
	},
	{
		icon: "👨‍✈️",
		title: "Sopir Berpengalaman",
		desc: "Sopir profesional, ramah, dan hafal jalur lokal di Kalimantan Timur.",
	},
	{
		icon: "🛡️",
		title: "Aman & Terpercaya",
		desc: "Sudah dipercaya lebih dari 5.000 pelanggan dengan rekam jejak yang terbukti.",
	},
	{
		icon: "📱",
		title: "Pesan Mudah",
		desc: "Cukup chat WhatsApp. Tidak perlu unduh aplikasi atau buat akun apapun.",
	},
] as const;

const WhyUs = () => {
	return (
		<section
			id="kenapa-kami"
			className="section-py bg-neutral-900"
			aria-labelledby="whyus-heading"
		>
			<div className="container-main">
				{/* Header */}
				<div className="text-center mb-12">
					<p className="text-label text-primary-400 mb-3" aria-hidden="true">
						Mengapa Kami?
					</p>
					<h2 id="whyus-heading" className="text-headline text-white mb-4">
						Alasan Ribuan Pelanggan Percaya Kami
					</h2>
					<p className="text-body-lg text-neutral-400 max-w-2xl mx-auto">
						Kami bukan sekadar transportasi. Kami hadir untuk memastikan setiap
						perjalanan Anda selamat, nyaman, dan tepat waktu.
					</p>
				</div>

				{/* Reason cards */}
				<div
					className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5"
					role="list"
					aria-label="Alasan memilih kami"
				>
					{REASONS.map((r) => (
						<div
							key={r.title}
							role="listitem"
							className="bg-neutral-800 rounded-2xl p-6 border border-neutral-700"
						>
							{/* Icon */}
							<div
								className="w-12 h-12 rounded-xl bg-neutral-700 flex items-center justify-center text-xl mb-4"
								aria-hidden="true"
							>
								{r.icon}
							</div>

							{/* Text — white on neutral-800: 14:1 ✅ */}
							<h3 className="text-white font-bold text-lg mb-2">{r.title}</h3>
							{/* neutral-400 on neutral-800: ~6:1 ✅ */}
							<p className="text-neutral-400 text-sm leading-relaxed">
								{r.desc}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default WhyUs;
