import AnimateIn from "./AnimateIn";
import Link from "next/link";
import { buildWhatsAppUrl } from "@/config/brand";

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
	const waMsg =
		"Halo, saya ingin mengetahui lebih lanjut tentang layanan Anda.";
	return (
		<section
			id="kenapa-kami"
			className="section-py bg-white"
			aria-labelledby="whyus-heading"
		>
			<div className="container-main">
				<div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-16 items-start">
					{/* Left: Sticky header */}
					<AnimateIn animation="slide-left" className="lg:sticky lg:top-24">
						<p className="section-label mb-2" aria-hidden="true">
							Mengapa Kami?
						</p>
						<span className="blue-rule" aria-hidden="true" />
						<h2 id="whyus-heading" className="text-headline mb-5">
							Standar Perjalanan
							<br className="hidden sm:block" /> yang Tidak Kami Kompromikan
						</h2>
						<p className="text-body-lg mb-8">
							Kepercayaan Anda adalah fondasi kami. Enam komitmen ini hadir di
							setiap perjalanan — tanpa pengecualian.
						</p>
						<a
							href={buildWhatsAppUrl(waMsg)}
							target="_blank"
							rel="noopener noreferrer"
							className="btn-blue"
						>
							Hubungi Kami
						</a>
					</AnimateIn>

					{/* Right: 2-col grid of reason cards */}
					<div
						className="grid grid-cols-1 sm:grid-cols-2 gap-4"
						role="list"
						aria-label="Alasan memilih kami"
					>
						{REASONS.map((r, i) => (
							<AnimateIn key={r.title} animation="fade-up" delay={i * 70}>
								<div
									role="listitem"
									className="group rounded-2xl p-5 border border-slate-100 bg-white shadow-card
									           hover:shadow-card-hover hover:border-blue-100 transition-all duration-300"
								>
									<div
										className="w-11 h-11 rounded-xl bg-blue-100 flex items-center justify-center text-xl mb-4
										           group-hover:bg-blue-200 transition-colors duration-300"
										aria-hidden="true"
									>
										{r.icon}
									</div>
									<h3 className="text-ink-900 font-bold text-base mb-1.5">
										{r.title}
									</h3>
									<p className="text-ink-500 text-sm leading-relaxed">
										{r.desc}
									</p>
								</div>
							</AnimateIn>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default WhyUs;
