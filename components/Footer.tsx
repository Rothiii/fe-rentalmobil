import Link from "next/link";
import { BRAND, buildWhatsAppUrl } from "@/config/brand";
import { SERVICES } from "@/config/data";

const NAV_LINKS = [
	{ label: "Beranda", href: "#beranda" },
	{ label: "Layanan", href: "#layanan" },
	{ label: "Cek Rute", href: "#rute" },
	{ label: "Cara Pesan", href: "#cara-pesan" },
];

const SOCIALS = [
	{
		label: "Instagram",
		href: "/",
		icon: (
			<svg
				viewBox="0 0 24 24"
				fill="currentColor"
				className="w-4 h-4"
				aria-hidden="true"
			>
				<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
			</svg>
		),
	},
	{
		label: "Facebook",
		href: "/",
		icon: (
			<svg
				viewBox="0 0 24 24"
				fill="currentColor"
				className="w-4 h-4"
				aria-hidden="true"
			>
				<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
			</svg>
		),
	},
	{
		label: "YouTube",
		href: "/",
		icon: (
			<svg
				viewBox="0 0 24 24"
				fill="currentColor"
				className="w-4 h-4"
				aria-hidden="true"
			>
				<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
			</svg>
		),
	},
];

const Footer = () => {
	return (
		<footer
			id="contact"
			className="bg-ink-900"
			aria-labelledby="footer-heading"
		>
			<h2 id="footer-heading" className="sr-only">
				Footer
			</h2>

			<div className="container-main py-12 lg:py-16">
				{/* ── Main grid ── */}
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
					{/* Brand column */}
					<div className="sm:col-span-2 lg:col-span-1">
						<Link
							href="#beranda"
							className="flex items-center gap-3 mb-5 focus-ring rounded-lg w-fit group"
							aria-label={`${BRAND.name} — Kembali ke atas`}
						>
							{/* Gold lettermark */}
							<span
								className="w-9 h-9 rounded-lg bg-gold-400 flex items-center justify-center
								           text-ink-900 font-bold text-base leading-none flex-shrink-0
								           group-hover:bg-gold-300 transition-colors"
								aria-hidden="true"
							>
								{BRAND.name.charAt(0)}
							</span>
							<span className="font-display font-semibold text-white text-base leading-tight">
								{BRAND.name}
							</span>
						</Link>

						<p className="text-sm text-ink-400 leading-relaxed mb-6">
							Mitra perjalanan terpercaya Anda di Kalimantan Timur — hadir
							sepenuh hati sejak {BRAND.yearFounded}.
						</p>

						{/* Contact info */}
						<div className="space-y-2.5 mb-6">
							<a
								href={`tel:${BRAND.phone.replace(/\D/g, "")}`}
								className="flex items-center gap-2.5 text-sm text-ink-400 hover:text-gold-300 transition-colors focus-ring rounded"
								aria-label={`Telepon ${BRAND.phone}`}
							>
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="1.75"
									className="w-4 h-4 flex-shrink-0 text-gold-500"
									aria-hidden="true"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
									/>
								</svg>
								<span>{BRAND.phone}</span>
							</a>
							<a
								href={`mailto:${BRAND.email}`}
								className="flex items-center gap-2.5 text-sm text-ink-400 hover:text-gold-300 transition-colors focus-ring rounded"
								aria-label={`Email ${BRAND.email}`}
							>
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="1.75"
									className="w-4 h-4 flex-shrink-0 text-gold-500"
									aria-hidden="true"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
									/>
								</svg>
								<span>{BRAND.email}</span>
							</a>
						</div>

						{/* Socials */}
						<div className="flex items-center gap-2.5">
							{SOCIALS.map((s) => (
								<Link
									key={s.label}
									href={s.href}
									className="w-9 h-9 rounded-lg bg-ink-700 border border-ink-600 flex items-center justify-center
									           text-ink-400 hover:bg-gold-400/15 hover:border-gold-400/40 hover:text-gold-300
									           transition-all duration-200 focus-ring"
									aria-label={s.label}
								>
									{s.icon}
								</Link>
							))}
						</div>
					</div>

					{/* Navigation column */}
					<nav aria-label="Navigasi footer">
						<h3 className="text-xs font-bold text-gold-400 mb-5 uppercase tracking-widest">
							Navigasi
						</h3>
						<ul className="space-y-3" role="list">
							{NAV_LINKS.map((item) => (
								<li key={item.href}>
									<Link
										href={item.href}
										className="text-sm text-ink-400 hover:text-white transition-colors focus-ring rounded"
									>
										{item.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>

					{/* Services column */}
					<div>
						<h3 className="text-xs font-bold text-gold-400 mb-5 uppercase tracking-widest">
							Layanan
						</h3>
						<ul className="space-y-3" role="list">
							{SERVICES.map((s) => (
								<li key={s.id} className="flex items-center gap-2">
									<span className="text-gold-500 text-sm" aria-hidden="true">
										{s.icon}
									</span>
									<span className="text-sm text-ink-400">{s.name}</span>
								</li>
							))}
						</ul>
					</div>

					{/* WhatsApp CTA column */}
					<div>
						<h3 className="text-xs font-bold text-gold-400 mb-5 uppercase tracking-widest">
							Hubungi Kami
						</h3>
						<p className="text-sm text-ink-400 leading-relaxed mb-5">
							Tim kami siap melayani setiap pertanyaan Anda — 24 jam sehari, 7
							hari seminggu, tanpa hari libur.
						</p>
						<a
							href={buildWhatsAppUrl(
								`Halo ${BRAND.name}, saya ingin bertanya tentang layanan yang tersedia.`,
							)}
							target="_blank"
							rel="noopener noreferrer"
							className="btn-gold inline-flex items-center gap-2"
							aria-label="Chat dengan kami di WhatsApp"
						>
							<svg
								viewBox="0 0 24 24"
								fill="currentColor"
								className="w-4 h-4"
								aria-hidden="true"
							>
								<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
							</svg>
							Chat WhatsApp
						</a>
					</div>
				</div>

				{/* ── Divider ── */}
				<div
					className="h-px bg-gradient-to-r from-transparent via-ink-700 to-transparent mb-8"
					aria-hidden="true"
				/>

				{/* ── Bottom bar ── */}
				<div className="flex flex-col sm:flex-row items-center justify-between gap-3">
					<p className="text-xs text-ink-500">
						© {BRAND.yearFounded} {BRAND.name}. Seluruh hak dilindungi.
					</p>
					<div className="flex items-center gap-5">
						<Link
							href="/"
							className="text-xs text-ink-500 hover:text-ink-300 transition-colors focus-ring rounded"
						>
							Kebijakan Privasi
						</Link>
						<Link
							href="/"
							className="text-xs text-ink-500 hover:text-ink-300 transition-colors focus-ring rounded"
						>
							Syarat &amp; Ketentuan
						</Link>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
