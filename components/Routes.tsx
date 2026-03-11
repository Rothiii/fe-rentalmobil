"use client";

import { useState, useId } from "react";
import { CITIES, findRoute, formatDuration, formatPrice } from "@/config/data";
import { buildWhatsAppUrl } from "@/config/brand";

export default function Routes() {
	const [from, setFrom] = useState("");
	const [to, setTo] = useState("");

	const fromId = useId();
	const toId = useId();

	const route = from && to && from !== to ? findRoute(from, to) : undefined;
	const showNoRoute = from && to && from !== to && !route;

	function handleBook(type: "travel" | "carter") {
		const msg =
			type === "carter"
				? `Halo, saya ingin memesan *Carter* dari *${from}* ke *${to}*. Mohon info ketersediaan.`
				: `Halo, saya ingin memesan *Travel Reguler* dari *${from}* ke *${to}*. Mohon info jadwal.`;
		window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
	}

	function handleSwap() {
		setFrom(to);
		setTo(from);
	}

	return (
		<section
			id="rute"
			className="relative overflow-hidden bg-[#090f1f] section-py"
			aria-labelledby="routes-heading"
		>
			{/* Background decoration */}
			<div
				className="absolute inset-0 pointer-events-none"
				aria-hidden="true"
				style={{
					backgroundImage:
						"radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
					backgroundSize: "28px 28px",
				}}
			/>
			<div
				className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
				style={{
					background:
						"radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 65%)",
				}}
				aria-hidden="true"
			/>

			<div className="container-main relative z-10">
				{/* Header */}
				<div className="text-center mb-10 sm:mb-14">
					<span
						className="inline-block text-xs font-bold uppercase tracking-[0.15em] text-blue-400 mb-3"
						aria-hidden="true"
					>
						Kalkulator Rute
					</span>
					<h2
						id="routes-heading"
						className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5"
					>
						Tahu Biaya Perjalanan
						<br className="hidden sm:block" />{" "}
						<span
							style={{
								background: "linear-gradient(135deg, #60a5fa, #818cf8)",
								WebkitBackgroundClip: "text",
								WebkitTextFillColor: "transparent",
								backgroundClip: "text",
							}}
						>
							Sebelum Berangkat
						</span>
					</h2>
					<p className="text-white/50 text-lg max-w-xl mx-auto leading-relaxed">
						Pilih kota asal dan tujuan — estimasi jarak, waktu, dan harga muncul
						seketika.
					</p>
				</div>

				{/* 2-col layout */}
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
					{/* LEFT: Form */}
					<div className="glass-dark rounded-3xl p-6 sm:p-8">
						<h3 className="font-bold text-xl text-white mb-6">
							Hitung Estimasi
						</h3>

						<div className="space-y-4 mb-2">
							<div>
								<label
									htmlFor={fromId}
									className="block text-sm font-semibold text-white/60 mb-1.5"
								>
									Kota Asal
								</label>
								<select
									id={fromId}
									value={from}
									onChange={(e) => setFrom(e.target.value)}
									aria-required="true"
									className="w-full px-4 py-3 rounded-xl border border-white/15 bg-white/8 text-white text-base placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-150 appearance-none cursor-pointer"
									style={{ colorScheme: "dark" }}
								>
									<option value="" style={{ background: "#090f1f" }}>
										Pilih kota asal…
									</option>
									{CITIES.map((c) => (
										<option
											key={c}
											value={c}
											disabled={c === to}
											style={{ background: "#090f1f" }}
										>
											{c}
										</option>
									))}
								</select>
							</div>

							{/* Swap */}
							<div className="flex items-center justify-center">
								<button
									type="button"
									onClick={handleSwap}
									disabled={!from && !to}
									className="flex items-center gap-2 text-xs text-blue-400 font-semibold hover:text-blue-300 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
									aria-label="Tukar asal dan tujuan"
								>
									<svg
										width="14"
										height="14"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										strokeWidth="2.5"
										strokeLinecap="round"
										aria-hidden="true"
									>
										<path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4" />
									</svg>
									Tukar Rute
								</button>
							</div>

							<div>
								<label
									htmlFor={toId}
									className="block text-sm font-semibold text-white/60 mb-1.5"
								>
									Kota Tujuan
								</label>
								<select
									id={toId}
									value={to}
									onChange={(e) => setTo(e.target.value)}
									aria-required="true"
									className="w-full px-4 py-3 rounded-xl border border-white/15 bg-white/8 text-white text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-150 appearance-none cursor-pointer"
									style={{ colorScheme: "dark" }}
								>
									<option value="" style={{ background: "#090f1f" }}>
										Pilih kota tujuan…
									</option>
									{CITIES.map((c) => (
										<option
											key={c}
											value={c}
											disabled={c === from}
											style={{ background: "#090f1f" }}
										>
											{c}
										</option>
									))}
								</select>
							</div>
						</div>
					</div>

					{/* RIGHT: Result */}
					<div className="glass-dark rounded-3xl p-6 sm:p-8 min-h-[180px] sm:min-h-[300px] flex flex-col justify-center">
						{/* Idle */}
						{!from && !to && (
							<div className="text-center py-4">
								<div className="w-16 h-16 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center mx-auto mb-4">
									<svg
										width="28"
										height="28"
										viewBox="0 0 24 24"
										fill="none"
										stroke="#60a5fa"
										strokeWidth="1.5"
										strokeLinecap="round"
										aria-hidden="true"
									>
										<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
									</svg>
								</div>
								<p className="text-sm text-white/40 font-medium">
									Pilih kota asal dan tujuan
								</p>
								<p className="text-xs text-white/25 mt-1">
									Estimasi akan muncul di sini
								</p>
							</div>
						)}

						{/* No route found */}
						{showNoRoute && (
							<div
								className="rounded-2xl border border-blue-500/20 bg-blue-600/10 p-5 text-center"
								role="alert"
								aria-live="polite"
							>
								<p className="text-sm text-white/70 mb-4">
									Rute{" "}
									<strong className="text-white">
										{from} → {to}
									</strong>{" "}
									belum tersedia. Hubungi kami untuk informasi lebih lanjut.
								</p>
								<a
									href={buildWhatsAppUrl(
										`Halo, saya ingin tanya rute dari ${from} ke ${to}. Apakah tersedia?`,
									)}
									target="_blank"
									rel="noopener noreferrer"
									className="btn-blue-sm mx-auto"
								>
									Tanya via WhatsApp
								</a>
							</div>
						)}

						{/* Route result */}
						{route && (
							<div
								aria-live="polite"
								aria-label="Detail estimasi rute"
								className="animate-scale-in"
							>
								{/* Route header */}
								<div className="flex items-center justify-center gap-3 mb-5 px-4 py-3 rounded-2xl bg-blue-600/15 border border-blue-500/25">
									<span className="font-bold text-white">{from}</span>
									<svg
										width="20"
										height="20"
										viewBox="0 0 24 24"
										fill="none"
										stroke="#60a5fa"
										strokeWidth="2.5"
										strokeLinecap="round"
										aria-hidden="true"
									>
										<path d="M5 12h14M12 5l7 7-7 7" />
									</svg>
									<span className="font-bold text-white">{to}</span>
								</div>

								{/* Info grid */}
								<div className="grid grid-cols-2 gap-3 mb-4">
									<div className="rounded-xl p-4 text-center bg-white/5 border border-white/8">
										<p className="text-xs text-white/40 uppercase tracking-wide mb-1 font-semibold">
											Jarak
										</p>
										<p className="text-xl font-bold text-white">
											{route.distanceKm}{" "}
											<span className="text-sm font-semibold text-white/40">
												km
											</span>
										</p>
									</div>
									<div className="rounded-xl p-4 text-center bg-white/5 border border-white/8">
										<p className="text-xs text-white/40 uppercase tracking-wide mb-1 font-semibold">
											Estimasi
										</p>
										<p className="text-xl font-bold text-white">
											{formatDuration(route.durationMin)}
										</p>
									</div>
								</div>

								<div className="grid grid-cols-2 gap-3 mb-5">
									<div className="rounded-xl p-4 text-center bg-blue-600/20 border border-blue-500/25">
										<p className="text-xs font-bold text-blue-400 uppercase tracking-tight mb-1">
											Per Kursi
										</p>
										<p className="text-lg font-bold text-blue-300">
											{formatPrice(route.pricePerSeat)}
										</p>
										<p className="text-xs text-white/30 mt-0.5">per orang</p>
									</div>
									<div className="rounded-xl p-4 text-center bg-white/5 border border-white/8">
										<p className="text-xs font-bold text-white/50 uppercase tracking-tight mb-1">
											Carter
										</p>
										<p className="text-lg font-bold text-white">
											{formatPrice(route.pricePerCar)}
										</p>
										<p className="text-xs text-white/30 mt-0.5">per mobil</p>
									</div>
								</div>

								<div className="grid grid-cols-2 gap-3">
									<button
										onClick={() => handleBook("travel")}
										className="btn-outline"
										aria-label={`Pesan kursi dari ${from} ke ${to}`}
									>
										Pesan Kursi
									</button>
									<button
										onClick={() => handleBook("carter")}
										className="btn-blue"
										aria-label={`Pesan carter dari ${from} ke ${to}`}
									>
										Pesan Carter
									</button>
								</div>

								<p className="text-center text-xs text-white/25 mt-4">
									* Estimasi. Harga final dikonfirmasi via WhatsApp.
								</p>
							</div>
						)}
					</div>
				</div>
			</div>
		</section>
	);
}
