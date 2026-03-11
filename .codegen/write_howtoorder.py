content = '''\
import AnimateIn from "./AnimateIn";
import { BRAND, buildWhatsAppUrl } from "@/config/brand";

const STEPS = [
	{
		num: "01",
		title: "Pilih Layanan & Rute",
		desc: "Gunakan kalkulator rute di atas untuk mengetahui estimasi harga, jarak, dan waktu tempuh perjalanan Anda.",
		icon: "🗺️",
		bg: "bg-blue-600",
		deco: "text-white/8",
	},
	{
		num: "02",
		title: "Konfirmasi via WhatsApp",
		desc: "Tekan tombol Pesan — Anda langsung terhubung dengan tim kami untuk konfirmasi jadwal dan metode pembayaran.",
		icon: "💬",
		bg: "bg-blue-700",
		deco: "text-white/8",
	},
	{
		num: "03",
		title: "Duduk Santai, Kami Jemput",
		desc: "Pengemudi kami tiba tepat waktu di titik penjemputan. Nikmati perjalanan hingga tujuan dengan nyaman dan aman.",
		icon: "🚗",
		bg: "bg-blue-800",
		deco: "text-white/8",
	},
] as const;

export default function HowToOrder() {
	const waMessage = `Halo, saya ingin memesan layanan ${BRAND.name}. Bisa bantu saya memulai?`;

	return (
		<section
			id="cara-pesan"
			className="overflow-hidden"
			aria-labelledby="howtoorder-heading"
		>
			{/* Section heading above the panels */}
			<div className="bg-slate-50 pt-20 lg:pt-28 pb-16 text-center">
				<AnimateIn animation="fade-up">
					<span className="section-label" aria-hidden="true">
						Cara Pesan
					</span>
					<span className="blue-rule-center" aria-hidden="true" />
					<h2
						id="howtoorder-heading"
						className="text-headline mb-5"
					>
						Tiga Langkah,{" "}
						<span className="text-blue-600">Langsung Jalan</span>
					</h2>
					<p className="text-body-lg max-w-md mx-auto">
						Tanpa aplikasi, tanpa pendaftaran. Semudah mengirim pesan WhatsApp.
					</p>
				</AnimateIn>
			</div>

			{/* Full-width step panels */}
			<div role="list" aria-label="Langkah pemesanan">
				{STEPS.map((step, idx) => (
					<AnimateIn key={step.num} animation="fade-up" delay={idx * 80}>
						<div
							role="listitem"
							className={`relative overflow-hidden ${step.bg}`}
						>
							{/* Giant decorative step number */}
							<div
								className={`absolute inset-y-0 pointer-events-none select-none flex items-center font-black leading-none ${step.deco} ${
									idx % 2 === 0 ? "right-0 pr-6" : "left-0 pl-6"
								}`}
								style={{ fontSize: "clamp(8rem, 22vw, 18rem)" }}
								aria-hidden="true"
							>
								{step.num}
							</div>

							{/* Content */}
							<div
								className={`container-main relative z-10 py-16 sm:py-20 flex flex-col ${
									idx % 2 === 0
										? "items-start sm:items-start"
										: "items-start sm:items-end text-left sm:text-right"
								}`}
							>
								<div className={`max-w-lg ${idx % 2 !== 0 ? "sm:ml-auto" : ""}`}>
									{/* Step label */}
									<div className="flex items-center gap-3 mb-5">
										<span
											className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center font-black text-white text-lg border border-white/20"
											aria-hidden="true"
										>
											{step.num}
										</span>
										<span className="text-xs font-bold uppercase tracking-widest text-white/50">
											Langkah {step.num}
										</span>
									</div>

									{/* Icon + Title */}
									<div className="flex items-center gap-3 mb-4">
										<span className="text-4xl" aria-hidden="true">
											{step.icon}
										</span>
										<h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
											{step.title}
										</h3>
									</div>

									<p className="text-white/65 text-base sm:text-lg leading-relaxed">
										{step.desc}
									</p>
								</div>
							</div>
						</div>
					</AnimateIn>
				))}
			</div>

			{/* CTA panel */}
			<div className="bg-[#090f1f] py-16 sm:py-20 text-center relative overflow-hidden">
				{/* Background glow */}
				<div
					className="absolute inset-0 pointer-events-none"
					style={{
						background:
							"radial-gradient(ellipse at center, rgba(37,99,235,0.15) 0%, transparent 65%)",
					}}
					aria-hidden="true"
				/>
				<AnimateIn animation="fade-up" className="relative z-10">
					<p className="text-white/40 text-sm font-semibold uppercase tracking-widest mb-4">
						Siap Berangkat?
					</p>
					<h3 className="text-3xl sm:text-4xl font-extrabold text-white mb-6">
						Pesan Sekarang,{" "}
						<span
							style={{
								background: "linear-gradient(135deg, #60a5fa, #818cf8)",
								WebkitBackgroundClip: "text",
								WebkitTextFillColor: "transparent",
								backgroundClip: "text",
							}}
						>
							Langsung Kami Respon
						</span>
					</h3>
					<a
						href={buildWhatsAppUrl(waMessage)}
						target="_blank"
						rel="noopener noreferrer"
						className="btn-blue-lg"
					>
						<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0">
							<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
						</svg>
						Hubungi via WhatsApp
					</a>
				</AnimateIn>
			</div>
		</section>
	);
}
'''

import os
base = '/Users/rafidalkhairy/Rafid/ngoding/fe-rentalmobil/components'
with open(os.path.join(base, 'HowToOrder.tsx'), 'w') as f:
    f.write(content)
print('HowToOrder written:', content.count('\n'), 'lines')
