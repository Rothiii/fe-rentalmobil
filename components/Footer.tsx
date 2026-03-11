import Link from "next/link";
import Image from "next/image";
import { BRAND, buildWhatsAppUrl } from "@/config/brand";
import { SERVICES } from "@/config/data";

const NAV_LINKS = [
	{ label: "Beranda", href: "#beranda" },
	{ label: "Layanan", href: "#layanan" },
	{ label: "Cek Rute", href: "#rute" },
	{ label: "Cara Pesan", href: "#cara-pesan" },
];

const SOCIALS = [
	{ label: "Facebook", icon: "/facebook.svg", href: "/" },
	{ label: "Instagram", icon: "/instagram.svg", href: "/" },
	{ label: "YouTube", icon: "/youtube.svg", href: "/" },
];

const Footer = () => {
	return (
		<footer
			id="contact"
			className="bg-neutral-900"
			aria-labelledby="footer-heading"
		>
			<h2 id="footer-heading" className="sr-only">
				Footer
			</h2>

			<div className="container-main py-12 lg:py-16">
				{/* ── Main grid ── */}
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
					{/* Brand column */}
					<div className="sm:col-span-2 lg:col-span-1">
						<Link
							href="#beranda"
							className="flex items-center gap-3 mb-5 focus-ring rounded-lg w-fit"
							aria-label={`${BRAND.name} — Kembali ke atas`}
						>
							<Image
								src={BRAND.logo}
								alt=""
								width={36}
								height={36}
								aria-hidden="true"
							/>
							<span className="font-bold text-white text-base">
								{BRAND.name}
							</span>
						</Link>

						<p className="text-sm text-neutral-400 leading-relaxed mb-5">
							Layanan transportasi terpercaya di Kalimantan Timur. Melayani
							dengan sepenuh hati sejak {BRAND.yearFounded}.
						</p>

						{/* Contact info */}
						<div className="space-y-2.5">
							<a
								href={`tel:${BRAND.phone.replace(/\D/g, "")}`}
								className="flex items-center gap-2.5 text-sm text-neutral-400 hover:text-white transition-colors focus-ring rounded"
								aria-label={`Telepon ${BRAND.phone}`}
							>
								<span aria-hidden="true">📞</span>
								<span>{BRAND.phone}</span>
							</a>
							<a
								href={`mailto:${BRAND.email}`}
								className="flex items-center gap-2.5 text-sm text-neutral-400 hover:text-white transition-colors focus-ring rounded"
								aria-label={`Email ${BRAND.email}`}
							>
								<span aria-hidden="true">📧</span>
								<span>{BRAND.email}</span>
							</a>
						</div>

						{/* Socials */}
						<div className="flex items-center gap-3 mt-5">
							{SOCIALS.map((s) => (
								<Link
									key={s.label}
									href={s.href}
									className="w-9 h-9 rounded-xl bg-neutral-800 flex items-center justify-center
                             hover:bg-neutral-700 transition-colors focus-ring"
									aria-label={s.label}
								>
									<Image
										src={s.icon}
										alt=""
										width={18}
										height={18}
										aria-hidden="true"
									/>
								</Link>
							))}
						</div>
					</div>

					{/* Navigation column */}
					<nav aria-label="Navigasi footer">
						<h3 className="text-sm font-bold text-white mb-5 uppercase tracking-wider">
							Navigasi
						</h3>
						<ul className="space-y-3" role="list">
							{NAV_LINKS.map((item) => (
								<li key={item.href}>
									<Link
										href={item.href}
										className="text-sm text-neutral-400 hover:text-white transition-colors focus-ring rounded"
									>
										{item.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>

					{/* Services column */}
					<div>
						<h3 className="text-sm font-bold text-white mb-5 uppercase tracking-wider">
							Layanan
						</h3>
						<ul className="space-y-3" role="list">
							{SERVICES.map((s) => (
								<li key={s.id}>
									<span className="text-sm text-neutral-400">
										{s.icon} {s.name}
									</span>
								</li>
							))}
						</ul>
					</div>

					{/* WhatsApp CTA column */}
					<div>
						<h3 className="text-sm font-bold text-white mb-5 uppercase tracking-wider">
							Hubungi Kami
						</h3>
						<p className="text-sm text-neutral-400 leading-relaxed mb-5">
							Chat langsung dengan tim kami. Kami siap membantu kapan saja — 24
							jam sehari, 7 hari seminggu.
						</p>
						<a
							href={buildWhatsAppUrl(
								`Halo ${BRAND.name}, saya ingin bertanya tentang layanan yang tersedia.`,
							)}
							target="_blank"
							rel="noopener noreferrer"
							className="btn-primary-sm"
							aria-label="Chat dengan kami di WhatsApp"
						>
							<span aria-hidden="true">💬</span>
							Chat WhatsApp
						</a>
					</div>
				</div>

				{/* ── Bottom bar ── */}
				<div className="border-t border-neutral-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
					<p className="text-sm text-neutral-500">
						© {BRAND.yearFounded} {BRAND.name}. Seluruh hak dilindungi.
					</p>
					<div className="flex items-center gap-5">
						<Link
							href="/"
							className="text-sm text-neutral-500 hover:text-neutral-300 transition-colors focus-ring rounded"
						>
							Kebijakan Privasi
						</Link>
						<Link
							href="/"
							className="text-sm text-neutral-500 hover:text-neutral-300 transition-colors focus-ring rounded"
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
