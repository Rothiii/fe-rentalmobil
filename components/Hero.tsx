import Link from "next/link";
import { BRAND, buildWhatsAppUrl } from "@/config/brand";

const STATS = [
	{ value: "5.000+", label: "Pelanggan Puas" },
	{ value: "10+", label: "Armada Aktif" },
	{ value: "8", label: "Kota Tujuan" },
	{ value: "24/7", label: "Siap Melayani" },
];

const Hero = () => {
	const waMessage =
		`Halo, saya tertarik dengan layanan ${BRAND.name}. ` +
		`Bisa bantu saya pilih layanan yang sesuai?`;

	return (
		<section
			id="beranda"
			className="pt-[72px] bg-white"
			aria-labelledby="hero-heading"
		>
			<div className="container-main section-py">
				<div className="max-w-3xl mx-auto text-center">
					{/* Eyebrow badge */}
					<div className="flex justify-center mb-6">
						<span className="badge-primary">
							<span aria-hidden="true">📍</span>
							Melayani Kalimantan Timur
						</span>
					</div>

					{/* Main heading — largest text, decorative green on "Kalimantan Timur" */}
					<h1 id="hero-heading" className="text-display mb-6">
						Transportasi Aman & Nyaman{" "}
						<span className="text-primary-600">Kalimantan Timur</span>
					</h1>

					{/* Tagline */}
					<p className="text-body-lg max-w-2xl mx-auto mb-10">
						{BRAND.tagline}
					</p>

					{/* CTA buttons */}
					<div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16">
						<a
							href={buildWhatsAppUrl(waMessage)}
							target="_blank"
							rel="noopener noreferrer"
							className="btn-primary-lg w-full sm:w-auto"
						>
							<span aria-hidden="true">💬</span>
							Pesan via WhatsApp
						</a>
						<Link href="#layanan" className="btn-secondary-lg w-full sm:w-auto">
							Lihat Layanan &amp; Harga
						</Link>
					</div>

					{/* Stats strip */}
					<div
						className="grid grid-cols-2 sm:grid-cols-4 gap-3"
						aria-label="Statistik layanan"
					>
						{STATS.map((stat) => (
							<div key={stat.label} className="card p-5 text-center">
								<p
									className="text-3xl font-bold text-primary-700 mb-1"
									aria-label={`${stat.value} ${stat.label}`}
								>
									{stat.value}
								</p>
								<p className="text-caption">{stat.label}</p>
							</div>
						))}
					</div>
				</div>
			</div>

			{/* Section separator */}
			<div className="divider" aria-hidden="true" />
		</section>
	);
};

export default Hero;
