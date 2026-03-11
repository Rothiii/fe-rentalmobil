import Link from "next/link";
import { BRAND, buildWhatsAppUrl } from "@/config/brand";

const STATS = [
	{ value: "5.000+", label: "Perjalanan Sukses" },
	{ value: "10+", label: "Armada Siap" },
	{ value: "8", label: "Kota Tujuan" },
	{ value: "24 / 7", label: "Selalu Tersedia" },
];

const Hero = () => {
	const waMessage = `Halo, saya ingin mengetahui layanan ${BRAND.name} lebih lanjut. Bisa bantu saya?`;

	return (
		<section
			id="beranda"
			className="pt-[69px] relative overflow-hidden bg-dark-hero"
			aria-labelledby="hero-heading"
		>
			{/* Decorative gold orb — visual depth, Gestalt proximity */}
			<div
				className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full
                    bg-gold-400/10 blur-3xl pointer-events-none"
				aria-hidden="true"
			/>
			<div
				className="absolute bottom-0 -left-24 w-[360px] h-[360px] rounded-full
                    bg-gold-600/8 blur-3xl pointer-events-none"
				aria-hidden="true"
			/>

			<div className="container-main py-20 lg:py-32 relative">
				<div className="max-w-3xl mx-auto text-center">
					{/* Eyebrow — Hick's Law: anchor context first */}
					<div className="flex justify-center mb-7">
						<span
							className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
                              bg-gold-400/15 border border-gold-400/30 text-gold-300 text-sm font-semibold
                              tracking-wide"
						>
							<span
								className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse"
								aria-hidden="true"
							/>
							Melayani Kalimantan Timur
						</span>
					</div>

					{/* Primary heading — display font, Playfair */}
					<h1
						id="hero-heading"
						className="font-display font-bold text-white mb-6
                              text-4xl sm:text-5xl lg:text-[3.75rem] leading-tight tracking-tight"
					>
						Perjalanan Anda,{" "}
						<span className="text-gold-400">Prioritas Kami</span>
					</h1>

					{/* Sub-heading */}
					<p className="text-ink-300 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
						{BRAND.tagline}
					</p>

					{/* CTA pair — Jacob's Law: familiar button hierarchy */}
					<div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
						<a
							href={buildWhatsAppUrl(waMessage)}
							target="_blank"
							rel="noopener noreferrer"
							className="btn-gold-lg w-full sm:w-auto"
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
							Pesan via WhatsApp
						</a>
						<Link
							href="#layanan"
							className="btn-outline-lg w-full sm:w-auto border-white/30 text-white hover:bg-white/10 hover:border-white/50"
						>
							Lihat Semua Layanan
						</Link>
					</div>

					{/* Stats — credibility anchoring */}
					<div
						className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/10 rounded-3xl overflow-hidden border border-white/10"
						aria-label="Statistik layanan"
					>
						{STATS.map((stat, i) => (
							<div
								key={stat.label}
								className={`bg-white/5 px-6 py-5 text-center ${i === 0 ? "rounded-tl-3xl" : ""} ${i === 1 ? "rounded-tr-3xl sm:rounded-none" : ""} ${i === 2 ? "rounded-bl-3xl sm:rounded-none" : ""} ${i === 3 ? "rounded-br-3xl" : ""}`}
							>
								<p
									className="font-display font-bold text-gold-400 text-2xl sm:text-3xl mb-1"
									aria-label={`${stat.value} ${stat.label}`}
								>
									{stat.value}
								</p>
								<p className="text-ink-400 text-xs font-medium uppercase tracking-wide">
									{stat.label}
								</p>
							</div>
						))}
					</div>
				</div>
			</div>

			{/* Bottom wave transition to cream section */}
			<div
				className="h-12 bg-gradient-to-b from-transparent to-cream-100"
				aria-hidden="true"
			/>
		</section>
	);
};

export default Hero;
