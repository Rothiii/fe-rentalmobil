"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { BRAND, buildWhatsAppUrl } from "@/config/brand";

const POPULAR_ROUTES = [
	{
		from: "Balikpapan",
		to: "Samarinda",
		duration: "±2,5 jam",
		km: 120,
		price: "Rp 500.000",
	},
	{
		from: "Balikpapan",
		to: "IKN (Nusantara)",
		duration: "±1,5 jam",
		km: 85,
		price: "ab Rp 350.000",
	},
	{
		from: "Samarinda",
		to: "Bontang",
		duration: "±2 jam",
		km: 120,
		price: "Rp 450.000",
	},
	{
		from: "Balikpapan",
		to: "Penajam",
		duration: "±1 jam",
		km: 45,
		price: "Rp 250.000",
	},
	{
		from: "Samarinda",
		to: "Tenggarong",
		duration: "±45 mnt",
		km: 40,
		price: "Rp 200.000",
	},
];

const STATS = [
	{ value: "5.000+", label: "Perjalanan" },
	{ value: "10+", label: "Armada" },
	{ value: "8", label: "Kota" },
	{ value: "24/7", label: "Siap" },
];

const WA_MSG = `Halo ${BRAND.name}, saya ingin pesan travel. Bisa bantu saya?`;

export default function Hero() {
	const [activeRoute, setActiveRoute] = useState(0);
	const [animating, setAnimating] = useState(false);

	useEffect(() => {
		const id = setInterval(() => {
			setAnimating(true);
			setTimeout(() => {
				setActiveRoute((i) => (i + 1) % POPULAR_ROUTES.length);
				setAnimating(false);
			}, 320);
		}, 3500);
		return () => clearInterval(id);
	}, []);

	const route = POPULAR_ROUTES[activeRoute];

	return (
		<section
			id="beranda"
			className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#090f1f]"
			aria-labelledby="hero-heading"
		>
			{/* Dot grid texture */}
			<div
				className="absolute inset-0 pointer-events-none"
				aria-hidden="true"
				style={{
					backgroundImage:
						"radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
					backgroundSize: "28px 28px",
				}}
			/>

			{/* Animated orb blobs */}
			<div
				className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full opacity-20 pointer-events-none animate-spin-slow"
				style={{
					background:
						"radial-gradient(circle at 30% 40%, #2563eb 0%, transparent 70%)",
				}}
				aria-hidden="true"
			/>
			<div
				className="absolute bottom-[-15%] right-[-5%] w-[500px] h-[500px] rounded-full opacity-15 pointer-events-none animate-spin-slow"
				style={{
					background:
						"radial-gradient(circle at 70% 60%, #4f46e5 0%, transparent 70%)",
					animationDirection: "reverse",
					animationDuration: "12s",
				}}
				aria-hidden="true"
			/>

			<div className="container-main relative z-10 pt-20 sm:pt-28 pb-12 sm:pb-16 lg:pb-24">
				<div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 sm:gap-12 lg:gap-16 items-center">
					{/* ── LEFT: Text content ── */}
					<div>
						{/* Eyebrow badge */}
						<div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-600/10 text-blue-400 text-sm font-semibold mb-5 sm:mb-8 animate-fade-in">
							<span
								className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse-dot"
								aria-hidden="true"
							/>
							Melayani Kalimantan Timur Sejak {BRAND.yearFounded}
						</div>

						{/* Headline with word-reveal animation */}
						<h1
							id="hero-heading"
							className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight text-white mb-5 sm:mb-6"
						>
							<span className="block overflow-hidden">
								<span
									className="block animate-word-reveal"
									style={{ animationDelay: "100ms" }}
								>
									Perjalanan
								</span>
							</span>
							<span className="block overflow-hidden">
								<span
									className="block animate-word-reveal"
									style={{ animationDelay: "220ms" }}
								>
									Lebih{" "}
									<span
										style={{
											background:
												"linear-gradient(135deg,#60a5fa,#818cf8,#3b82f6)",
											WebkitBackgroundClip: "text",
											WebkitTextFillColor: "transparent",
											backgroundClip: "text",
										}}
									>
										Nyaman
									</span>
								</span>
							</span>
							<span className="block overflow-hidden">
								<span
									className="block animate-word-reveal"
									style={{ animationDelay: "340ms" }}
								>
									&amp; Terpercaya
								</span>
							</span>
						</h1>

						<p
							className="text-white/60 text-base sm:text-lg leading-relaxed mb-7 sm:mb-10 max-w-lg animate-fade-in-up"
							style={{ animationDelay: "480ms" }}
						>
							{BRAND.tagline} Armada terawat, pengemudi berpengalaman, harga
							transparan tanpa biaya tersembunyi.
						</p>

						{/* CTA buttons */}
						<div
							className="flex flex-col sm:flex-row gap-3 mb-8 sm:mb-12 animate-fade-in-up"
							style={{ animationDelay: "560ms" }}
						>
							<a
								href={buildWhatsAppUrl(WA_MSG)}
								target="_blank"
								rel="noopener noreferrer"
								className="btn-blue-lg"
								aria-label="Pesan via WhatsApp"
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
								href="#rute"
								className="inline-flex items-center justify-center gap-2 px-9 py-4 min-h-[56px] rounded-xl text-md font-semibold border-2 border-white/20 text-white hover:border-white/40 hover:bg-white/5 transition-all duration-200 focus-ring"
							>
								Cek Estimasi Rute
							</Link>
						</div>

						{/* Stats bar */}
						<dl
							className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 animate-fade-in"
							style={{ animationDelay: "640ms" }}
						>
							{STATS.map((s) => (
								<div key={s.label} className="flex flex-col gap-0.5">
									<dt className="text-2xl font-extrabold text-white">
										{s.value}
									</dt>
									<dd className="text-sm text-white/50">{s.label}</dd>
								</div>
							))}
						</dl>
					</div>

					{/* ── RIGHT: Route Ticker Card ── */}
					<div className="animate-fade-in" style={{ animationDelay: "200ms" }}>
						<div className="glass-dark rounded-3xl p-1 shadow-2xl shadow-black/40">
							{/* Card header */}
							<div className="flex items-center gap-2 px-5 pt-5 pb-4 border-b border-white/8">
								<span
									className="w-2 h-2 rounded-full bg-blue-500 animate-pulse-dot"
									aria-hidden="true"
								/>
								<span className="text-xs font-semibold text-white/40 uppercase tracking-widest">
									Rute Populer
								</span>
								<span className="ml-auto flex gap-1">
									{POPULAR_ROUTES.map((_, i) => (
										<button
											key={i}
											onClick={() => {
												setAnimating(true);
												setTimeout(() => {
													setActiveRoute(i);
													setAnimating(false);
												}, 200);
											}}
											className={`h-1.5 rounded-full transition-all duration-300 ${i === activeRoute ? "w-6 bg-blue-500" : "w-1.5 bg-white/20 hover:bg-white/40"}`}
											aria-label={`Rute ${i + 1}`}
										/>
									))}
								</span>
							</div>

							{/* Animated route content */}
							<div
								className={`px-5 py-6 transition-all duration-300 ${animating ? "opacity-0 translate-y-3" : "opacity-100 translate-y-0"}`}
							>
								{/* Cities */}
								<div className="flex items-center gap-4 mb-5">
									<div className="flex flex-col gap-1 items-center">
										<div
											className="w-3 h-3 rounded-full bg-blue-500 ring-4 ring-blue-500/20"
											aria-hidden="true"
										/>
										<div
											className="w-px h-8 bg-gradient-to-b from-blue-500 to-indigo-500"
											aria-hidden="true"
										/>
										<div
											className="w-3 h-3 rounded-full bg-indigo-400 ring-4 ring-indigo-400/20"
											aria-hidden="true"
										/>
									</div>
									<div className="flex flex-col justify-between h-14 flex-1">
										<div>
											<p className="text-xs text-white/40 font-medium">Dari</p>
											<p className="text-xl font-bold text-white leading-tight">
												{route.from}
											</p>
										</div>
										<div>
											<p className="text-xs text-white/40 font-medium">
												Tujuan
											</p>
											<p className="text-xl font-bold text-white leading-tight">
												{route.to}
											</p>
										</div>
									</div>
								</div>

								{/* Details grid */}
								<div className="grid grid-cols-3 gap-3 mb-6">
									<div className="bg-white/5 rounded-xl px-3 py-2.5">
										<p className="text-[10px] text-white/40 font-medium mb-0.5">
											Jarak
										</p>
										<p className="text-sm font-bold text-white">
											{route.km} km
										</p>
									</div>
									<div className="bg-white/5 rounded-xl px-3 py-2.5">
										<p className="text-[10px] text-white/40 font-medium mb-0.5">
											Durasi
										</p>
										<p className="text-sm font-bold text-white">
											{route.duration}
										</p>
									</div>
									<div className="bg-white/5 rounded-xl px-3 py-2.5">
										<p className="text-[10px] text-white/40 font-medium mb-0.5">
											Harga
										</p>
										<p className="text-sm font-bold text-blue-400">
											{route.price}
										</p>
									</div>
								</div>

								<a
									href={buildWhatsAppUrl(
										`Halo ${BRAND.name}, saya mau pesan rute ${route.from} ke ${route.to}. Bisa info lebih lanjut?`,
									)}
									target="_blank"
									rel="noopener noreferrer"
									className="btn-blue w-full text-sm py-3"
								>
									Pesan Rute Ini
								</a>
							</div>

							{/* Footer label */}
							<p className="text-center text-xs text-white/25 pb-4">
								Harga mulai dari • Hubungi untuk harga pasti
							</p>
						</div>
					</div>
				</div>
			</div>

			{/* Bottom fade to next section */}
			<div
				className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#090f1f] to-transparent pointer-events-none"
				aria-hidden="true"
			/>
		</section>
	);
}
