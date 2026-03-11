"use client";

import { useState } from "react";
import { SERVICES } from "@/config/data";
import { BRAND, buildWhatsAppUrl } from "@/config/brand";

export default function Services() {
	const [activeIdx, setActiveIdx] = useState(0);
	const [displayIdx, setDisplayIdx] = useState(0);
	const [fading, setFading] = useState(false);

	const switchTo = (i: number) => {
		if (i === activeIdx) return;
		setFading(true);
		setTimeout(() => {
			setDisplayIdx(i);
			setActiveIdx(i);
			setFading(false);
		}, 220);
	};

	const svc = SERVICES[displayIdx];

	return (
		<section
			id="layanan"
			className="bg-slate-50 section-py"
			aria-labelledby="services-heading"
		>
			<div className="container-main">
				{/* Header */}
				<div className="text-center mb-10 sm:mb-14">
					<span className="section-label" aria-hidden="true">
						Layanan Kami
					</span>
					<h2 id="services-heading" className="text-headline">
						Solusi Transportasi,{" "}
						<span className="text-blue-600">Satu Platform</span>
					</h2>
					<p className="text-body-lg mt-4 max-w-xl mx-auto">
						Pilih layanan yang sesuai kebutuhan perjalanan Anda. Klik layanan di
						bawah untuk melihat detail lengkap.
					</p>
				</div>

				{/* Showcase layout */}
				<div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-6 lg:gap-8">
					{/* LEFT: Featured panel */}
					<div
						className={`card overflow-hidden transition-all duration-220 ${
							fading ? "opacity-0 -translate-x-3" : "opacity-100 translate-x-0"
						}`}
					>
						<div className="relative overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 p-8 sm:p-10 text-white min-h-[200px] flex items-center gap-6">
							{/* Decorative background shape */}
							<div
								className="absolute -right-8 -top-8 w-48 h-48 rounded-full bg-white/5 pointer-events-none"
								aria-hidden="true"
							/>
							<div
								className="absolute -right-2 bottom-0 text-[8rem] font-black leading-none select-none pointer-events-none"
								style={{ color: "rgba(255,255,255,0.06)" }}
								aria-hidden="true"
							>
								{svc.icon}
							</div>

							{/* Icon + title */}
							<div
								className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center text-3xl shrink-0 border border-white/20"
								aria-hidden="true"
							>
								{svc.icon}
							</div>
							<div>
								{svc.isPopular && (
									<span className="inline-block text-xs font-bold uppercase tracking-wider bg-white/20 text-white rounded-md px-2.5 py-1 mb-2">
										Paling Populer
									</span>
								)}
								<h3 className="text-2xl sm:text-3xl font-extrabold mb-1">
									{svc.name}
								</h3>
								<p className="text-white/70 text-base leading-relaxed">
									{svc.shortDesc}
								</p>
							</div>
						</div>

						<div className="p-8 sm:p-10">
							{/* Features */}
							<ul className="space-y-3 mb-8" aria-label="Fitur layanan">
								{svc.details.map((d) => (
									<li key={d} className="flex items-start gap-3 text-ink-600">
										<span
											className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center shrink-0 mt-0.5"
											aria-hidden="true"
										>
											<svg
												width="10"
												height="10"
												viewBox="0 0 12 12"
												fill="none"
												aria-hidden="true"
											>
												<path
													d="M2 6L5 9L10 3"
													stroke="#2563EB"
													strokeWidth="2"
													strokeLinecap="round"
													strokeLinejoin="round"
												/>
											</svg>
										</span>
										<span className="text-base">{d}</span>
									</li>
								))}
							</ul>

							{/* Price + CTA */}
							<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 border-t border-slate-100">
								<div>
									<p className="text-xs text-ink-400 uppercase tracking-wider font-medium mb-0.5">
										Mulai dari
									</p>
									<p className="text-2xl font-extrabold text-blue-600">
										{svc.priceLabel}
									</p>
								</div>
								<a
									href={buildWhatsAppUrl(svc.waMessage)}
									target="_blank"
									rel="noopener noreferrer"
									className="btn-blue"
									aria-label={`Pesan ${svc.name} via WhatsApp`}
								>
									<svg
										width="16"
										height="16"
										viewBox="0 0 24 24"
										fill="currentColor"
										aria-hidden="true"
									>
										<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
									</svg>
									Pesan Sekarang
								</a>
							</div>
						</div>
					</div>

					{/* RIGHT: Service thumbnail list */}
					<div className="flex flex-col gap-3" role="list">
						{SERVICES.map((s, i) => (
							<button
								key={s.id}
								onClick={() => switchTo(i)}
								role="listitem"
								aria-pressed={i === activeIdx}
								aria-label={`Pilih layanan ${s.name}`}
								className={`flex items-center gap-4 rounded-2xl p-5 text-left transition-all duration-200 border-2 ${
									i === activeIdx
										? "bg-white border-blue-500 shadow-md shadow-blue-100"
										: "bg-white border-slate-100 hover:border-blue-200 hover:shadow-sm"
								}`}
							>
								<div
									className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 transition-all duration-200 ${
										i === activeIdx
											? "bg-blue-600"
											: "bg-slate-100 group-hover:bg-blue-50"
									}`}
									aria-hidden="true"
								>
									{s.icon}
								</div>
								<div className="flex-1 min-w-0">
									<p
										className={`font-bold text-sm leading-tight mb-1 ${
											i === activeIdx ? "text-blue-700" : "text-ink-800"
										}`}
									>
										{s.name}
									</p>
									<p className="text-xs text-ink-400 leading-snug line-clamp-2">
										{s.shortDesc}
									</p>
								</div>
								<div className="shrink-0">
									{i === activeIdx ? (
										<div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center">
											<svg
												width="12"
												height="12"
												viewBox="0 0 12 12"
												fill="none"
												aria-hidden="true"
											>
												<path
													d="M2.5 6h7M6.5 3l3 3-3 3"
													stroke="#2563EB"
													strokeWidth="1.5"
													strokeLinecap="round"
													strokeLinejoin="round"
												/>
											</svg>
										</div>
									) : (
										<svg
											width="16"
											height="16"
											viewBox="0 0 16 16"
											fill="none"
											aria-hidden="true"
										>
											<path
												d="M6 4l4 4-4 4"
												stroke="#CBD5E1"
												strokeWidth="1.5"
												strokeLinecap="round"
												strokeLinejoin="round"
											/>
										</svg>
									)}
								</div>
							</button>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
