"use client";

import { useState, useId } from "react";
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

	return (
		<section
			id="rute"
			className="section-py bg-white"
			aria-labelledby="routes-heading"
		>
			<div className="container-main">
				{/* Section header */}
				<div className="text-center mb-14">
					<p className="section-label" aria-hidden="true">
						Kalkulator Rute
					</p>
					<span className="gold-rule" aria-hidden="true" />
					<h2 id="routes-heading" className="text-headline mb-5">
						Tahu Biaya Perjalanan
						<br className="hidden sm:block" /> Sebelum Berangkat
					</h2>
					<p className="text-body-lg max-w-xl mx-auto">
						Pilih kota asal dan tujuan — estimasi jarak, waktu, dan harga muncul
						seketika.
					</p>
				</div>

				{/* ── Calculator Card ── */}
				<div
					id="route-calculator"
					className="max-w-[580px] mx-auto bg-white rounded-3xl border border-cream-400 shadow-xl p-6 sm:p-10"
					style={{ scrollMarginTop: "100px" }}
				>
					<h3 className="font-display font-bold text-xl text-ink-900 mb-6">
						Hitung Estimasi
					</h3>

					{/* Selectors */}
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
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

					{/* Rute tidak tersedia */}
					{showNoRoute && (
						<div
							className="rounded-2xl border border-cream-400 bg-cream-100 p-5 text-center"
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
								className="btn-gold-sm mx-auto"
							>
								Tanya via WhatsApp
							</a>
						</div>
					)}

					{/* Hasil rute */}
					{route && (
						<div aria-live="polite" aria-label="Detail estimasi rute">
							{/* Route arrow */}
							<div className="flex items-center justify-center gap-3 mb-6 px-4 py-3 rounded-2xl bg-gold-50 border border-gold-200">
								<span className="font-bold text-ink-900 text-base">{from}</span>
								<svg
									width="20"
									height="20"
									viewBox="0 0 24 24"
									fill="none"
									stroke="#9A6F00"
									strokeWidth="2.5"
									strokeLinecap="round"
									aria-hidden="true"
								>
									<path d="M5 12h14M12 5l7 7-7 7" />
								</svg>
								<span className="font-bold text-ink-900 text-base">{to}</span>
							</div>

							{/* Distance & Duration */}
							<div className="grid grid-cols-2 gap-3 mb-4">
								<div className="rounded-2xl p-4 text-center bg-cream-100 border border-cream-400">
									<p className="text-xs font-semibold text-ink-400 uppercase tracking-wide mb-1">
										Jarak
									</p>
									<p className="text-xl sm:text-2xl font-bold text-ink-900">
										{route.distanceKm}{" "}
										<span className="text-sm font-semibold text-ink-400">
											km
										</span>
									</p>
								</div>
								<div className="rounded-2xl p-4 text-center bg-cream-100 border border-cream-400">
									<p className="text-xs font-semibold text-ink-400 uppercase tracking-wide mb-1">
										Estimasi
									</p>
									<p className="text-base sm:text-xl font-bold text-ink-900">
										{formatDuration(route.durationMin)}
									</p>
								</div>
							</div>

							{/* Prices */}
							<div className="grid grid-cols-2 gap-3 mb-6">
								<div className="rounded-2xl p-3 sm:p-4 text-center bg-gold-50 border border-gold-200">
									<p className="text-xs font-bold text-gold-700 uppercase tracking-tight mb-1">
										Per Kursi
									</p>
									<p className="text-base sm:text-xl font-bold text-gold-800 break-all">
										{formatPrice(route.pricePerSeat)}
									</p>
									<p className="text-xs text-ink-400 mt-0.5">per orang</p>
								</div>
								<div className="rounded-2xl p-3 sm:p-4 text-center bg-cream-100 border border-cream-400">
									<p className="text-xs font-bold text-ink-600 uppercase tracking-tight mb-1">
										Carter
									</p>
									<p className="text-base sm:text-xl font-bold text-ink-900 break-all">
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
									className="btn-gold"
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

					{/* Idle state */}
					{!from && !to && (
						<p className="text-center text-sm text-ink-400 py-2">
							Silakan pilih kota asal dan tujuan di atas.
						</p>
					)}
				</div>
			</div>
		</section>
	);
};

export default Routes;
