"use client";

import { useState, useId } from "react";
import AnimateIn from "./AnimateIn";
import { CITIES, findRoute, formatDuration, formatPrice } from "@/config/data";
import { buildWhatsAppUrl } from "@/config/brand";

const Routes = () => {
	const [from, setFrom] = useState("");
	const [to, setTo] = useState("");

	const fromId = useId();
	const toId = useId();

	const route = from && to && from !== to ? findRoute(from, to) : undefined;
	const showNoRoute = from && to && from !== to && !route;

	function handleBook(type: "travel" | "carter") {
		const msg =
			type === "carter"
				? `Halo, saya ingin memesan *Carter* dari *${from}* ke *${to}*. Mohon info ketersediaan dan harganya.`
				: `Halo, saya ingin memesan *Travel Reguler* dari *${from}* ke *${to}*. Mohon info ketersediaan kursi.`;
		window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
	}

	function handleSwap() {
		setFrom(to);
		setTo(from);
	}

	return (
		<section
			id="rute"
			className="section-py bg-white"
			aria-labelledby="routes-heading"
		>
			<div className="container-main">
				{/* Section header */}
				<AnimateIn animation="fade-up" className="text-center mb-14">
					<p className="section-label" aria-hidden="true">
						Kalkulator Rute
					</p>
					<span className="blue-rule-center" aria-hidden="true" />
					<h2 id="routes-heading" className="text-headline mb-5">
						Tahu Biaya Perjalanan
						<br className="hidden sm:block" /> Sebelum Berangkat
					</h2>
					<p className="text-body-lg max-w-xl mx-auto">
						Pilih kota asal dan tujuan — estimasi jarak, waktu, dan harga muncul
						seketika.
					</p>
				</AnimateIn>

				{/* 2-col layout */}
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start max-w-5xl mx-auto">
					{/* LEFT: Form panel */}
					<AnimateIn animation="slide-left">
						<div
							id="route-calculator"
							className="bg-white rounded-3xl border border-slate-100 shadow-card p-6 sm:p-8"
							style={{ scrollMarginTop: "100px" }}
						>
							<h3 className="font-bold text-xl text-ink-900 mb-6">
								Hitung Estimasi
							</h3>

							{/* City selectors */}
							<div className="space-y-4 mb-4">
								<div>
									<label
										htmlFor={fromId}
										className="block text-sm font-semibold text-ink-700 mb-1.5"
									>
										Kota Asal
									</label>
									<select
										id={fromId}
										value={from}
										onChange={(e) => setFrom(e.target.value)}
										className="select"
										aria-required="true"
									>
										<option value="">Pilih kota asal…</option>
										{CITIES.map((c) => (
											<option key={c} value={c} disabled={c === to}>
												{c}
											</option>
										))}
									</select>
								</div>

								{/* Swap button */}
								<div className="flex items-center justify-center">
									<button
										type="button"
										onClick={handleSwap}
										disabled={!from && !to}
										className="flex items-center gap-2 text-xs text-blue-600 font-semibold hover:text-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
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
										className="block text-sm font-semibold text-ink-700 mb-1.5"
									>
										Kota Tujuan
									</label>
									<select
										id={toId}
										value={to}
										onChange={(e) => setTo(e.target.value)}
										className="select"
										aria-required="true"
									>
										<option value="">Pilih kota tujuan…</option>
										{CITIES.map((c) => (
											<option key={c} value={c} disabled={c === from}>
												{c}
											</option>
										))}
									</select>
								</div>
							</div>
						</div>
					</AnimateIn>

					{/* RIGHT: Result panel */}
					<AnimateIn animation="slide-right">
						<div className="bg-white rounded-3xl border border-slate-100 shadow-card p-6 sm:p-8 min-h-[260px] flex flex-col justify-center">
							{/* Idle state */}
							{!from && !to && (
								<div className="text-center py-4">
									<div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-4">
										<svg
											width="24"
											height="24"
											viewBox="0 0 24 24"
											fill="none"
											stroke="#2563EB"
											strokeWidth="2"
											strokeLinecap="round"
											aria-hidden="true"
										>
											<circle cx="12" cy="12" r="10" />
											<path d="M12 8v4l3 3" />
										</svg>
									</div>
									<p className="text-sm text-ink-400 font-medium">
										Pilih kota asal dan tujuan
									</p>
									<p className="text-xs text-ink-400 mt-1">
										Estimasi akan muncul di sini secara otomatis
									</p>
								</div>
							)}

							{/* No route */}
							{showNoRoute && (
								<div
									className="rounded-2xl border border-blue-100 bg-blue-50 p-5 text-center"
									role="alert"
									aria-live="polite"
								>
									<p className="text-sm text-ink-600 mb-4">
										Rute{" "}
										<strong>
											{from} → {to}
										</strong>{" "}
										belum tersedia di sistem. Hubungi kami untuk informasi lebih
										lanjut.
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
									{/* Route arrow */}
									<div className="flex items-center justify-center gap-3 mb-5 px-4 py-3 rounded-2xl bg-blue-50 border border-blue-100">
										<span className="font-bold text-ink-900">{from}</span>
										<svg
											width="20"
											height="20"
											viewBox="0 0 24 24"
											fill="none"
											stroke="#2563EB"
											strokeWidth="2.5"
											strokeLinecap="round"
											aria-hidden="true"
										>
											<path d="M5 12h14M12 5l7 7-7 7" />
										</svg>
										<span className="font-bold text-ink-900">{to}</span>
									</div>

									{/* Distance & Duration */}
									<div className="grid grid-cols-2 gap-3 mb-4">
										<div className="rounded-xl p-4 text-center bg-slate-50 border border-slate-100">
											<p className="text-xs font-semibold text-ink-400 uppercase tracking-wide mb-1">
												Jarak
											</p>
											<p className="text-xl font-bold text-ink-900">
												{route.distanceKm}{" "}
												<span className="text-sm font-semibold text-ink-400">
													km
												</span>
											</p>
										</div>
										<div className="rounded-xl p-4 text-center bg-slate-50 border border-slate-100">
											<p className="text-xs font-semibold text-ink-400 uppercase tracking-wide mb-1">
												Estimasi
											</p>
											<p className="text-xl font-bold text-ink-900">
												{formatDuration(route.durationMin)}
											</p>
										</div>
									</div>

									{/* Prices */}
									<div className="grid grid-cols-2 gap-3 mb-5">
										<div className="rounded-xl p-4 text-center bg-blue-50 border border-blue-100">
											<p className="text-xs font-bold text-blue-600 uppercase tracking-tight mb-1">
												Per Kursi
											</p>
											<p className="text-lg font-bold text-blue-700">
												{formatPrice(route.pricePerSeat)}
											</p>
											<p className="text-xs text-ink-400 mt-0.5">per orang</p>
										</div>
										<div className="rounded-xl p-4 text-center bg-slate-50 border border-slate-100">
											<p className="text-xs font-bold text-ink-600 uppercase tracking-tight mb-1">
												Carter
											</p>
											<p className="text-lg font-bold text-ink-900">
												{formatPrice(route.pricePerCar)}
											</p>
											<p className="text-xs text-ink-400 mt-0.5">per mobil</p>
										</div>
									</div>

									{/* Book buttons */}
									<div className="grid grid-cols-2 gap-3">
										<button
											onClick={() => handleBook("travel")}
											className="btn-outline"
											aria-label={`Pesan kursi travel dari ${from} ke ${to}`}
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

									<p className="text-center text-xs text-ink-400 mt-4">
										* Estimasi. Harga final dikonfirmasi via WhatsApp.
									</p>
								</div>
							)}
						</div>
					</AnimateIn>
				</div>
			</div>
		</section>
	);
};

export default Routes;
