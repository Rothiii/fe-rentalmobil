import Link from "next/link";
import { BRAND, buildWhatsAppUrl } from "@/config/brand";

const TRUST = [
	"5.000+ perjalanan sukses",
	"Armada terawat & berpendingin",
	"Layanan 24 jam tanpa hari libur",
];

const STATS = [
	{ value: "5.000+", label: "Perjalanan" },
	{ value: "10+", label: "Armada" },
	{ value: "8", label: "Kota" },
	{ value: "24/7", label: "Siap" },
];

const Hero = () => {
	const waMessage = `Halo, saya ingin mengetahui layanan ${BRAND.name} lebih lanjut. Bisa bantu saya?`;

	return (
		<section
			id="beranda"
			className="pt-[68px] bg-white overflow-hidden relative"
			aria-labelledby="hero-heading"
		>
			{/* Blue mesh blobs */}
			<div
				className="absolute top-0 right-0 w-[560px] h-[560px] rounded-full bg-blue-50 -translate-y-1/4 translate-x-1/4 pointer-events-none"
				aria-hidden="true"
			/>
			<div
				className="absolute bottom-0 left-0 w-[320px] h-[320px] rounded-full bg-indigo-50/60 translate-y-1/3 -translate-x-1/4 pointer-events-none"
				aria-hidden="true"
			/>

			<div className="container-main relative py-16 lg:py-24">
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
					{/* LEFT: Text */}
					<div>
						<div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-semibold mb-7 animate-fade-in">
							<span
								className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse-dot"
								aria-hidden="true"
							/>
							Melayani Kalimantan Timur Sejak {BRAND.yearFounded}
						</div>

						<h1
							id="hero-heading"
							className="text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-ink-900 leading-tight tracking-tight mb-6 animate-fade-in-up"
							style={{ animationDelay: "80ms" }}
						>
							Perjalanan Lebih <span className="text-blue-600">Nyaman</span>
							<br className="hidden sm:block" />
							&amp; Lebih <span className="text-blue-600">Terpercaya</span>
						</h1>

						<p
							className="text-ink-500 text-lg leading-relaxed mb-8 max-w-lg animate-fade-in-up"
							style={{ animationDelay: "160ms" }}
						>
							{BRAND.tagline}
						</p>

						<div
							className="flex flex-col sm:flex-row gap-3 mb-10 animate-fade-in-up"
							style={{ animationDelay: "240ms" }}
						>
							<a
								href={buildWhatsAppUrl(waMessage)}
								target="_blank"
								rel="noopener noreferrer"
								className="btn-blue-lg"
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
							<Link href="#rute" className="btn-outline-lg">
								Cek Estimasi Rute
							</Link>
						</div>

						<ul
							className="flex flex-col gap-2.5 animate-fade-in"
							style={{ animationDelay: "320ms" }}
						>
							{TRUST.map((item) => (
								<li
									key={item}
									className="flex items-center gap-2.5 text-sm text-ink-500"
								>
									<span
										className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center shrink-0"
										aria-hidden="true"
									>
										<svg width="10" height="10" viewBox="0 0 12 12" fill="none">
											<path
												d="M2 6l3 3 5-5"
												stroke="#2563EB"
												strokeWidth="2"
												strokeLinecap="round"
												strokeLinejoin="round"
											/>
										</svg>
									</span>
									{item}
								</li>
							))}
						</ul>
					</div>

					{/* RIGHT: Trip Preview Card */}
					<div
						className="relative animate-slide-in-right"
						style={{ animationDelay: "180ms" }}
					>
						<div
							className="absolute inset-0 rounded-3xl bg-blue-50/60 -m-6 -z-10"
							aria-hidden="true"
						/>

						<div
							className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 animate-float"
							style={{ animationDelay: "800ms" }}
						>
							{/* Card header */}
							<div className="flex items-center justify-between mb-5">
								<div className="flex items-center gap-3">
									<div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
										<svg
											width="18"
											height="18"
											viewBox="0 0 24 24"
											fill="none"
											stroke="#2563EB"
											strokeWidth="2"
											strokeLinecap="round"
											aria-hidden="true"
										>
											<rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
											<path d="M7 11V7a5 5 0 0 1 10 0v4" />
										</svg>
									</div>
									<div>
										<p className="text-xs text-ink-400 font-medium">
											Estimasi Perjalanan
										</p>
										<p className="text-sm font-bold text-ink-900">
											Contoh Rute Populer
										</p>
									</div>
								</div>
								<span className="badge-blue text-xs">Langsung</span>
							</div>

							{/* Route visual */}
							<div className="bg-slate-50 rounded-2xl p-4 mb-4">
								<div className="flex items-start gap-3">
									<div className="flex flex-col items-center gap-1 pt-1">
										<div className="w-2.5 h-2.5 rounded-full bg-blue-600" />
										<div className="w-0.5 h-7 bg-blue-200" />
										<div className="w-2.5 h-2.5 rounded-full border-2 border-blue-600 bg-white" />
									</div>
									<div className="flex flex-col justify-between gap-2.5 flex-1">
										<div>
											<p className="text-xs text-ink-400">Keberangkatan</p>
											<p className="font-bold text-ink-900">Balikpapan</p>
										</div>
										<div>
											<p className="text-xs text-ink-400">Tujuan</p>
											<p className="font-bold text-ink-900">Samarinda</p>
										</div>
									</div>
									<div className="text-right">
										<p className="text-xs text-ink-400 mb-0.5">Estimasi</p>
										<p className="text-sm font-bold text-ink-900">~2,5 jam</p>
										<p className="text-xs text-ink-400">112 km</p>
									</div>
								</div>
							</div>

							{/* Prices */}
							<div className="grid grid-cols-2 gap-3 mb-5">
								<div className="rounded-xl bg-blue-50 border border-blue-100 p-3 text-center">
									<p className="text-xs text-blue-600 font-semibold uppercase tracking-wide mb-0.5">
										Per Kursi
									</p>
									<p className="text-lg font-bold text-blue-700">Rp 85rb</p>
									<p className="text-xs text-ink-400">per orang</p>
								</div>
								<div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-center">
									<p className="text-xs text-ink-500 font-semibold uppercase tracking-wide mb-0.5">
										Carter
									</p>
									<p className="text-lg font-bold text-ink-900">Rp 500rb</p>
									<p className="text-xs text-ink-400">per mobil</p>
								</div>
							</div>

							<Link href="#rute" className="btn-blue w-full">
								Hitung Rute Anda
							</Link>
						</div>

						{/* Stats strip */}
						<div className="grid grid-cols-4 gap-3 mt-5">
							{STATS.map((s) => (
								<div key={s.label} className="text-center">
									<p className="text-lg font-extrabold text-ink-900">
										{s.value}
									</p>
									<p className="text-xs text-ink-400">{s.label}</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Hero;
