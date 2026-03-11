import AnimateIn from "./AnimateIn";
import { BRAND, buildWhatsAppUrl } from "@/config/brand";

const STEPS = [
	{
		num: 1,
		title: "Pilih Layanan & Rute",
		desc: "Gunakan kalkulator rute di atas untuk mengetahui estimasi harga, jarak, dan waktu tempuh perjalanan Anda.",
	},
	{
		num: 2,
		title: "Konfirmasi via WhatsApp",
		desc: "Tekan tombol Pesan — Anda langsung terhubung dengan tim kami untuk konfirmasi jadwal dan metode pembayaran.",
	},
	{
		num: 3,
		title: "Duduk Santai, Kami Jemput",
		desc: "Pengemudi kami tiba tepat waktu di titik penjemputan. Nikmati perjalanan hingga tujuan dengan nyaman.",
	},
] as const;

const HowToOrder = () => {
	const waMessage = `Halo, saya ingin memesan layanan ${BRAND.name}. Bisa bantu saya memulai?`;

	return (
		<section
			id="cara-pesan"
			className="section-py bg-slate-50"
			aria-labelledby="howtoorder-heading"
		>
			<div className="container-main">
				{/* Section header */}
				<AnimateIn animation="fade-up" className="text-center mb-16">
					<p className="section-label" aria-hidden="true">
						Cara Pesan
					</p>
					<span className="blue-rule-center" aria-hidden="true" />
					<h2 id="howtoorder-heading" className="text-headline mb-5">
						Tiga Langkah,
						<br className="hidden sm:block" /> Langsung Jalan
					</h2>
					<p className="text-body-lg max-w-md mx-auto">
						Tanpa aplikasi, tanpa pendaftaran. Semudah mengirim pesan WhatsApp.
					</p>
				</AnimateIn>

				{/* Vertical timeline */}
				<div
					className="max-w-2xl mx-auto mb-16"
					role="list"
					aria-label="Langkah pemesanan"
				>
					{STEPS.map((step, idx) => (
						<AnimateIn key={step.num} animation="slide-left" delay={idx * 100}>
							<div
								role="listitem"
								className="flex gap-6 relative pb-10 last:pb-0"
							>
								{/* Connecting line */}
								{idx < STEPS.length - 1 && (
									<div
										className="absolute left-[19px] top-10 bottom-0 w-0.5 bg-blue-100"
										aria-hidden="true"
									/>
								)}

								{/* Step circle */}
								<div className="shrink-0 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-blue-glow z-10">
									{step.num}
								</div>

								{/* Content */}
								<div className="pt-1.5 pb-2">
									<h3 className="text-lg font-bold text-ink-900 mb-2">
										{step.title}
									</h3>
									<p className="text-sm text-ink-500 leading-relaxed">
										{step.desc}
									</p>
								</div>
							</div>
						</AnimateIn>
					))}
				</div>

				{/* CTA */}
				<AnimateIn animation="scale-in" className="text-center">
					<a
						href={buildWhatsAppUrl(waMessage)}
						target="_blank"
						rel="noopener noreferrer"
						className="btn-blue-lg inline-flex items-center gap-2"
					>
						<svg
							width="18"
							height="18"
							viewBox="0 0 24 24"
							fill="currentColor"
							aria-hidden="true"
							className="shrink-0"
						>
							<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
						</svg>
						Mulai Pesan Sekarang
					</a>
					<p className="text-caption text-ink-400 mt-4">
						Direspon dalam beberapa menit &bull; Layanan 24 jam
					</p>
				</AnimateIn>
			</div>
		</section>
	);
};

export default HowToOrder;
