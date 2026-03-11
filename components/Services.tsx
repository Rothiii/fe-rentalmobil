import { SERVICES } from "@/config/data";
import { buildWhatsAppUrl } from "@/config/brand";

const Services = () => {
	return (
		<section
			id="layanan"
			className="section-py bg-neutral-50"
			aria-labelledby="services-heading"
		>
			<div className="container-main">
				{/* Section header */}
				<div className="text-center mb-12">
					<p className="section-label" aria-hidden="true">
						Layanan Kami
					</p>
					<h2 id="services-heading" className="text-headline mb-4">
						Pilih Layanan yang Sesuai Kebutuhan
					</h2>
					<p className="text-body-lg max-w-2xl mx-auto">
						Kami menyediakan berbagai pilihan transportasi — dari antar-jemput
						harian hingga sewa mobil harian — untuk individu, keluarga, dan
						rombongan.
					</p>
				</div>

				{/* Service cards grid */}
				<div
					className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6"
					role="list"
					aria-label="Daftar layanan"
				>
					{SERVICES.map((service) => (
						<article
							key={service.id}
							role="listitem"
							className={`card flex flex-col overflow-hidden ${
								service.isPopular ? "ring-2 ring-primary-600" : ""
							}`}
						>
							{/* Popular badge */}
							{service.isPopular && (
								<div
									className="bg-primary-700 text-white text-sm font-semibold text-center py-2.5"
									aria-label="Layanan paling populer"
								>
									⭐ Paling Populer
								</div>
							)}

							<div className="p-6 flex flex-col flex-1">
								{/* Icon */}
								<div
									className="w-12 h-12 rounded-2xl bg-primary-100 flex items-center justify-center text-2xl mb-4"
									aria-hidden="true"
								>
									{service.icon}
								</div>

								{/* Name & short description */}
								<h3 className="text-lg font-bold text-neutral-900 mb-2">
									{service.name}
								</h3>
								<p className="text-body text-sm mb-4 flex-1">
									{service.shortDesc}
								</p>

								{/* Feature list */}
								<ul
									className="space-y-2 mb-5"
									aria-label={`Fitur ${service.name}`}
								>
									{service.details.map((detail) => (
										<li
											key={detail}
											className="flex items-start gap-2 text-sm text-neutral-600"
										>
											<span
												className="text-primary-700 font-bold mt-0.5 shrink-0"
												aria-hidden="true"
											>
												✓
											</span>
											{detail}
										</li>
									))}
								</ul>

								{/* Price */}
								<div className="divider pt-4 mb-4">
									<p className="text-caption mb-0.5">Harga mulai</p>
									<p className="text-lg font-bold text-primary-800">
										{service.priceLabel}
									</p>
								</div>

								{/* Book CTA */}
								<a
									href={buildWhatsAppUrl(service.waMessage)}
									target="_blank"
									rel="noopener noreferrer"
									className={
										service.isPopular
											? "btn-primary w-full"
											: "btn-secondary w-full"
									}
									aria-label={`Pesan layanan ${service.name}`}
								>
									Pesan Sekarang
								</a>
							</div>
						</article>
					))}
				</div>

				{/* Bottom note */}
				<p className="text-center text-caption mt-8">
					Semua layanan dapat dikustomisasi. Hubungi kami untuk kebutuhan
					khusus.
				</p>
			</div>
		</section>
	);
};

export default Services;
