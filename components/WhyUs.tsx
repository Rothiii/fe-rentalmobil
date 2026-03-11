const REASONS = [
	{
		icon: "⏰",
		title: "Siap 24 Jam Penuh",
		desc: "Berangkat subuh atau tengah malam — kami tetap siap. Tidak ada jam operasional yang terbatas.",
	},
	{
		icon: "💎",
		title: "Harga Terbuka",
		desc: "Lihat estimasi sebelum memesan. Tidak ada biaya kejutan di akhir perjalanan.",
	},
	{
		icon: "🚘",
		title: "Armada Prima",
		desc: "Kendaraan dirawat berkala, AC berfungsi optimal, kabin bersih dan nyaman selalu.",
	},
	{
		icon: "🧭",
		title: "Pengemudi Andal",
		desc: "Profesional, fasih rute lokal Kalimantan Timur, dan ramah kepada setiap penumpang.",
	},
	{
		icon: "🔒",
		title: "Dipercaya Ribuan",
		desc: "Rekam jejak lebih dari 5.000 perjalanan sukses membuktikan kepercayaan pelanggan kami.",
	},
	{
		icon: "📲",
		title: "Cukup WhatsApp",
		desc: "Tidak perlu aplikasi, tidak perlu buat akun. Satu pesan WhatsApp, semua beres.",
	},
] as const;

const WhyUs = () => {
	return (
		<section
			id="kenapa-kami"
			className="section-py relative overflow-hidden bg-dark-hero"
			aria-labelledby="whyus-heading"
		>
			{/* Gold glow decorators */}
			<div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gold-400/6 blur-3xl pointer-events-none" aria-hidden="true" />
			<div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-gold-600/6 blur-3xl pointer-events-none" aria-hidden="true" />

			<div className="container-main relative">
				{/* Header */}
				<div className="text-center mb-14">
					<p className="text-label text-gold-400 mb-2" aria-hidden="true">Mengapa Kami?</p>
					<span className="block w-16 h-1 rounded-full bg-gold-stripe mx-auto mb-5" aria-hidden="true" />
					<h2 id="whyus-heading" className="font-display font-bold text-white mb-5
                         text-3xl sm:text-[2.5rem] leading-tight tracking-tight">
						Standar Perjalanan<br className="hidden sm:block" /> yang Tidak Kami Kompromikan
					</h2>
					<p className="text-ink-400 text-lg max-w-xl mx-auto leading-relaxed">
						Kepercayaan Anda adalah fondasi kami. Enam komitmen ini hadir di
						setiap perjalanan — tanpa pengecualian.
					</p>
				</div>

				{/* Cards grid */}
				<div
					className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
					role="list"
					aria-label="Alasan memilih kami"
				>
					{REASONS.map((r) => (
						<div
							key={r.title}
							role="listitem"
							className="group rounded-3xl p-6 border border-white/8 bg-white/5
                         hover:bg-white/10 hover:border-gold-400/30
                         transition-all duration-300"
						>
							{/* Icon ring */}
							<div
								className="w-12 h-12 rounded-2xl bg-gold-400/15 border border-gold-400/20
                            flex items-center justify-center text-xl mb-5
                            group-hover:bg-gold-400/25 transition-colors duration-300"
								aria-hidden="true"
							>
								{r.icon}
							</div>

							<h3 className="text-white font-bold text-lg mb-2">{r.title}</h3>
							<p className="text-ink-400 text-sm leading-relaxed">{r.desc}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default WhyUs;
