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
				? `Halo, saya ingin pesan *Carter* dari *${from}* ke *${to}*. Mohon info ketersediaan dan harga.`
				: `Halo, saya ingin pesan *Travel Reguler* dari *${from}* ke *${to}*. Mohon info kursi tersedia.`;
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
				<div className="text-center mb-12">
					<p className="section-label" aria-hidden="true">
						Cek Rute
					</p>
					<h2 id="routes-heading" className="text-headline mb-4">
						Estimasi Jarak, Waktu &amp; Harga
					</h2>
					<p className="text-body-lg max-w-2xl mx-auto">
						Pilih kota keberangkatan dan tujuan untuk mendapatkan estimasi
						perjalanan dan biaya secara langsung.
					</p>
				</div>

				{/* ── Interactive Calculator ── */}
				<div
					id="route-calculator"
					className="max-w-[560px] mx-auto card p-6 sm:p-8"
					style={{ scrollMarginTop: "100px" }}
				>
					<h3 className="text-title mb-5 text-neutral-900">
						Hitung Estimasi Perjalanan
					</h3>

					{/* City selectors */}
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
						<div>
							<label
								htmlFor={fromId}
								className="block text-sm font-semibold text-neutral-700 mb-1.5"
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
								className="block text-sm font-semibold text-neutral-700 mb-1.5"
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
							className="card-flat p-5 text-center"
							role="alert"
							aria-live="polite"
						>
							<p className="text-sm text-neutral-600 mb-3">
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
								className="btn-primary-sm mx-auto"
							>
								Tanya via WhatsApp
							</a>
						</div>
					)}

					{/* Hasil rute */}
					{route && (
						<div aria-live="polite" aria-label="Detail estimasi rute">
							{/* Route label */}
							<div className="flex items-center justify-center gap-3 mb-5">
								<span className="font-bold text-neutral-900 text-lg">
									{from}
								</span>
								<svg
									width="20"
									height="20"
									viewBox="0 0 24 24"
									fill="none"
									stroke="#15803D"
									strokeWidth="2.5"
									strokeLinecap="round"
									aria-hidden="true"
								>
									<path d="M5 12h14M12 5l7 7-7 7" />
								</svg>
								<span className="font-bold text-neutral-900 text-lg">{to}</span>
							</div>

							{/* Distance & Duration */}
							<div className="grid grid-cols-2 gap-3 mb-4">
								<div className="bg-neutral-50 rounded-xl p-3 sm:p-4 text-center border border-neutral-100">
									<p className="text-caption mb-1">Jarak</p>
									<p className="text-xl sm:text-2xl font-bold text-neutral-900">
										{route.distanceKm}{" "}
										<span className="text-sm sm:text-base font-semibold text-neutral-500">
											km
										</span>
									</p>
								</div>
								<div className="bg-neutral-50 rounded-xl p-3 sm:p-4 text-center border border-neutral-100">
									<p className="text-caption mb-1">Estimasi Waktu</p>
									<p className="text-base sm:text-lg font-bold text-neutral-900">
										{formatDuration(route.durationMin)}
									</p>
								</div>
							</div>

							{/* Price options */}
							<div className="grid grid-cols-2 gap-3 mb-5">
								<div className="rounded-xl p-3 sm:p-4 text-center bg-primary-50 border border-primary-200">
									<p className="text-xs font-bold text-primary-700 uppercase tracking-tight mb-1">
										Per Kursi
									</p>
									<p className="text-base sm:text-xl font-bold text-primary-800 break-all">
										{formatPrice(route.pricePerSeat)}
									</p>
									<p className="text-xs text-primary-600 mt-0.5">per orang</p>
								</div>
								<div className="rounded-xl p-3 sm:p-4 text-center bg-neutral-50 border border-neutral-200">
									<p className="text-xs font-bold text-neutral-600 uppercase tracking-tight mb-1">
										Carter
									</p>
									<p className="text-base sm:text-xl font-bold text-neutral-900 break-all">
										{formatPrice(route.pricePerCar)}
									</p>
									<p className="text-xs text-neutral-500 mt-0.5">per mobil</p>
								</div>
							</div>

							{/* Book buttons */}
							<div className="grid grid-cols-2 gap-3">
								<button
									onClick={() => handleBook("travel")}
									className="btn-secondary"
									aria-label={`Pesan kursi travel dari ${from} ke ${to}`}
								>
									Pesan Kursi
								</button>
								<button
									onClick={() => handleBook("carter")}
									className="btn-primary"
									aria-label={`Pesan carter dari ${from} ke ${to}`}
								>
									Pesan Carter
								</button>
							</div>

							<p className="text-center text-xs text-neutral-400 mt-3">
								* Estimasi. Harga final dikonfirmasi via WhatsApp.
							</p>
						</div>
					)}

					{/* Idle state */}
					{!from && !to && (
						<p className="text-center text-caption text-neutral-400 py-2">
							Silakan pilih kota asal dan tujuan di atas.
						</p>
					)}
				</div>
			</div>
		</section>
	);
};

export default Routes;
