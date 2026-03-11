import { BRAND, buildWhatsAppUrl } from "@/config/brand";

const STEPS = [
	{
		num: "1",
		icon: "🔍",
		title: "Pilih Layanan & Rute",
		desc: "Cek layanan yang tersedia dan gunakan kalkulator rute untuk melihat estimasi harga perjalanan Anda.",
	},
	{
		num: "2",
		icon: "💬",
		title: "Hubungi via WhatsApp",
		desc: "Klik tombol Pesan. Anda langsung terhubung ke tim kami untuk konfirmasi jadwal dan pembayaran.",
	},
	{
		num: "3",
		icon: "🚗",
		title: "Berangkat & Sampai",
		desc: "Sopir kami menjemput tepat waktu di lokasi Anda. Duduk santai dan nikmati perjalanan!",
	},
] as const;

const HowToOrder = () => {
	const waMessage = `Halo, saya ingin tahu cara memesan layanan ${BRAND.name}. Bisa bantu?`;

	return (
		<section
			id="cara-pesan"
			className="section-py bg-neutral-50"
			aria-labelledby="howtoorder-heading"
		>
			<div className="container-main">
				{/* Section header */}
				<div className="text-center mb-14">
					<p className="section-label" aria-hidden="true">
						Cara Pesan
					</p>
					<h2 id="howtoorder-heading" className="text-headline mb-4">
						3 Langkah Mudah, Langsung Jalan
					</h2>
					<p className="text-body-lg max-w-xl mx-auto">
						Tidak perlu aplikasi, tidak perlu daftar. Cukup WhatsApp, perjalanan
						Anda siap.
					</p>
				</div>

				{/* Steps */}
				<div
					className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-14"
					role="list"
					aria-label="Langkah-langkah pemesanan"
				>
					{STEPS.map((step, idx) => (
						<div
							key={step.num}
							role="listitem"
							className="flex flex-col items-center text-center"
						>
							{/* Step indicator */}
							<div className="relative mb-5">
								<div
									className="w-16 h-16 rounded-full bg-primary-700 text-white
                              flex items-center justify-center shadow-md"
									aria-hidden="true"
								>
									<span className="text-2xl">{step.icon}</span>
								</div>
								{/* Step number badge */}
								<span
									className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-neutral-900
                               text-white text-xs font-bold flex items-center justify-center
                               border-2 border-white"
									aria-hidden="true"
								>
									{step.num}
								</span>
							</div>

							{/* Connector line (desktop only, not on last item) */}
							{idx < STEPS.length - 1 && (
								<div className="hidden md:block absolute" aria-hidden="true" />
							)}

							<h3 className="text-lg font-bold text-neutral-900 mb-2">
								{step.title}
							</h3>
							<p className="text-body text-sm max-w-xs">{step.desc}</p>
						</div>
					))}
				</div>

				{/* CTA */}
				<div className="text-center">
					<a
						href={buildWhatsAppUrl(waMessage)}
						target="_blank"
						rel="noopener noreferrer"
						className="btn-primary-lg inline-flex"
					>
						<span aria-hidden="true">💬</span>
						Mulai Pesan Sekarang
					</a>
					<p className="text-caption mt-3">
						Biasanya direspon dalam beberapa menit &bull; Layanan 24 jam
					</p>
				</div>
			</div>
		</section>
	);
};

export default HowToOrder;
