import { SERVICES } from "@/config/data";
import { buildWhatsAppUrl } from "@/config/brand";

const Services = () => {
	return (
		<section
			id="layanan"
			className="section-py bg-cream-100"
			aria-labelledby="services-heading"
		>
			<div className="container-main">
				{/* Section header */}
				<div className="text-center mb-14">
					<p className="section-label" aria-hidden="true">
						Layanan Kami
					</p>
					<span className="gold-rule" aria-hidden="true" />
					<h2 id="services-heading" className="text-headline mb-5">
						Satu Platform,
						<br className="hidden sm:block" /> Semua Kebutuhan Transportasi
					</h2>
					<p className="text-body-lg max-w-xl mx-auto">
						Dari antar-jemput harian hingga pengiriman barang — pilih sesuai
						kebutuhan, kami siap berangkat.
					</p>
				</div>

				{/* Service cards */}
				<div
					className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6"
					role="list"
					aria-label="Daftar layanan"
				>
					{SERVICES.map((service) => (
						<article
							key={service.id}
							role="listitem"
							className={`flex flex-col overflow-hidden rounded-3xl transition-all duration-300
								${
									service.isPopular
										? "bg-ink-900 border border-gold-400/30 shadow-xl hover:-translate-y-1 hover:shadow-2xl"
										: "bg-white border border-cream-400 shadow-card hover:shadow-card-hover hover:-translate-y-1"
								}`}
						>
							{/* Popular ribbon */}
							{service.isPopular && (
								<div className="bg-gold-stripe text-ink-900 text-xs font-bold text-center py-2.5 tracking-wider uppercase">
									✦ Paling Diminati
								</div>
							)}

							<div className="p-6 flex flex-col flex-1">
								{/* Icon */}
								<div
									className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-5
										${service.isPopular ? "bg-gold-400/20" : "bg-gold-50 border border-gold-200"}`}
									aria-hidden="true"
								>
									{service.icon}
								</div>

								{/* Name */}
								<h3
									className={`text-lg font-bold mb-2 ${service.isPopular ? "text-white" : "text-ink-900"}`}
								>
									{service.name}
								</h3>
								<p
									className={`text-sm leading-relaxed mb-5 flex-1 ${service.isPopular ? "text-ink-300" : "text-ink-500"}`}
								>
									{service.shortDesc}
								</p>

								{/* Features */}
								<ul
									className="space-y-2 mb-6"
									aria-label={`Fitur ${service.name}`}
								>
									{service.details.map((detail) => (
										<li
											key={detail}
											className={`flex items-start gap-2.5 text-sm ${service.isPopular ? "text-ink-300" : "text-ink-500"}`}
										>
											<span
												className="text-gold-500 font-bold mt-0.5 shrink-0"
												aria-hidden="true"
											>
												✓
											</span>
											{detail}
										</li>
									))}
								</ul>

								{/* Price */}
								<div
									className={`pt-4 mb-5 border-t ${service.isPopular ? "border-white/10" : "border-cream-400"}`}
								>
									<p
										className={`text-xs font-semibold uppercase tracking-wider mb-1 ${service.isPopular ? "text-ink-400" : "text-ink-400"}`}
									>
										Mulai dari
									</p>
									<p
										className={`text-xl font-bold ${service.isPopular ? "text-gold-400" : "text-gold-700"}`}
									>
										{service.priceLabel}
									</p>
								</div>

								{/* CTA */}
								<a
									href={buildWhatsAppUrl(service.waMessage)}
									target="_blank"
									rel="noopener noreferrer"
									className={
										service.isPopular ? "btn-gold w-full" : "btn-outline w-full"
									}
									aria-label={`Pesan layanan ${service.name}`}
								>
									Pesan Sekarang
								</a>
							</div>
						</article>
					))}
				</div>

				<p className="text-center text-caption mt-10">
					Butuh layanan khusus atau rombongan besar?{" "}
					<a
						href="#contact"
						className="text-gold-700 font-semibold hover:underline"
					>
						Hubungi kami langsung.
					</a>
				</p>
			</div>
		</section>
	);
};

export default Services;
