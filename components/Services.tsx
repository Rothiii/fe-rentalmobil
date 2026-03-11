import AnimateIn from "./AnimateIn";
import { SERVICES } from "@/config/data";
import { buildWhatsAppUrl } from "@/config/brand";

const Services = () => {
	return (
		<section
			id="layanan"
			className="section-py bg-slate-50"
			aria-labelledby="services-heading"
		>
			<div className="container-main">
				{/* Section header */}
				<AnimateIn animation="fade-up" className="text-center mb-14">
					<p className="section-label" aria-hidden="true">
						Layanan Kami
					</p>
					<span className="blue-rule-center" aria-hidden="true" />
					<h2 id="services-heading" className="text-headline mb-5">
						Satu Platform,
						<br className="hidden sm:block" /> Semua Kebutuhan Transportasi
					</h2>
					<p className="text-body-lg max-w-xl mx-auto">
						Dari antar-jemput harian hingga pengiriman barang — pilih sesuai
						kebutuhan, kami siap berangkat.
					</p>
				</AnimateIn>

				{/* Service cards */}
				<div
					className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6"
					role="list"
					aria-label="Daftar layanan"
				>
					{SERVICES.map((service, i) => (
						<AnimateIn
							key={service.id}
							animation="fade-up"
							delay={i * 80}
							className="flex"
						>
							<article
								role="listitem"
								className={`flex flex-col overflow-hidden rounded-3xl transition-all duration-300 w-full
									${
										service.isPopular
											? "bg-white border-l-4 border-l-blue-600 border border-slate-100 shadow-xl hover:-translate-y-1"
											: "bg-white border border-slate-100 shadow-card hover:shadow-card-hover hover:-translate-y-1"
									}`}
							>
								{/* Popular banner */}
								{service.isPopular && (
									<div className="bg-blue-600 text-white text-xs font-bold text-center py-2.5 tracking-wider uppercase">
										✦ Paling Diminati
									</div>
								)}

								<div className="p-6 flex flex-col flex-1">
									{/* Icon */}
									<div
										className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-5
											${service.isPopular ? "bg-blue-100" : "bg-slate-50 border border-slate-200"}`}
										aria-hidden="true"
									>
										{service.icon}
									</div>

									{/* Name */}
									<h3
										className={`text-lg font-bold mb-2 ${service.isPopular ? "text-blue-700" : "text-ink-900"}`}
									>
										{service.name}
									</h3>
									<p className="text-sm text-ink-500 leading-relaxed mb-5 flex-1">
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
												className="flex items-start gap-2.5 text-sm text-ink-500"
											>
												<span
													className={`font-bold mt-0.5 shrink-0 ${service.isPopular ? "text-blue-500" : "text-blue-400"}`}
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
										className={`pt-4 mb-5 border-t ${service.isPopular ? "border-blue-100" : "border-slate-100"}`}
									>
										<p className="text-xs font-semibold uppercase tracking-wider mb-1 text-ink-400">
											Mulai dari
										</p>
										<p
											className={`text-xl font-bold ${service.isPopular ? "text-blue-700" : "text-ink-900"}`}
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
											service.isPopular
												? "btn-blue w-full"
												: "btn-outline w-full"
										}
										aria-label={`Pesan layanan ${service.name}`}
									>
										Pesan Sekarang
									</a>
								</div>
							</article>
						</AnimateIn>
					))}
				</div>

				<p className="text-center text-caption mt-10">
					Butuh layanan khusus atau rombongan besar?{" "}
					<a
						href="#contact"
						className="text-blue-600 font-semibold hover:underline"
					>
						Hubungi kami langsung.
					</a>
				</p>
			</div>
		</section>
	);
};

export default Services;
