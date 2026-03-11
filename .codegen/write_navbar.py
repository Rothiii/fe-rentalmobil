content = '''\
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { BRAND } from "@/config/brand";

const NAV_ITEMS = [
	{ label: "Beranda", href: "#beranda" },
	{ label: "Layanan", href: "#layanan" },
	{ label: "Cek Rute", href: "#rute" },
	{ label: "Cara Pesan", href: "#cara-pesan" },
] as const;

const Navbar = () => {
	const [menuOpen, setMenuOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const [scrollPct, setScrollPct] = useState(0);

	useEffect(() => {
		const onScroll = () => {
			const s = window.scrollY;
			const max = document.body.scrollHeight - window.innerHeight;
			setScrolled(s > 8);
			setScrollPct(max > 0 ? Math.min((s / max) * 100, 100) : 0);
		};
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	useEffect(() => {
		const onResize = () => { if (window.innerWidth >= 1024) setMenuOpen(false); };
		window.addEventListener("resize", onResize);
		return () => window.removeEventListener("resize", onResize);
	}, []);

	const close = () => setMenuOpen(false);

	return (
		<header
			className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
				scrolled
					? "bg-[#090f1f]/90 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20"
					: "bg-transparent border-b border-transparent"
			}`}
			role="banner"
		>
			{/* Scroll progress line */}
			<div className="absolute top-0 inset-x-0 h-[2px] bg-white/5" aria-hidden="true">
				<div
					className="h-full bg-gradient-to-r from-blue-500 via-indigo-400 to-blue-600 transition-[width] duration-100 ease-linear"
					style={{ width: `${scrollPct}%` }}
				/>
			</div>

			<div className="container-main">
				<nav
					className="flex items-center justify-between h-[68px]"
					role="navigation"
					aria-label="Navigasi utama"
				>
					{/* Brand */}
					<Link
						href="#beranda"
						onClick={close}
						className="flex items-center gap-2.5 focus-ring rounded-lg group"
						aria-label={`${BRAND.name} — Kembali ke beranda`}
					>
						<span
							className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-blue-glow shrink-0 group-hover:bg-blue-500 transition-colors"
							aria-hidden="true"
						>
							<span className="text-white font-bold text-sm leading-none">
								{BRAND.name.charAt(0)}
							</span>
						</span>
						<span className="font-bold text-base hidden xs:block text-white">
							{BRAND.name}
						</span>
					</Link>

					{/* Desktop links */}
					<ul className="hidden lg:flex items-center gap-1" role="list">
						{NAV_ITEMS.map((item) => (
							<li key={item.href}>
								<Link
									href={item.href}
									className="px-4 py-2 rounded-lg text-sm font-medium text-white/70 hover:text-white hover:bg-white/8 transition-all duration-150 focus-ring"
								>
									{item.label}
								</Link>
							</li>
						))}
					</ul>

					{/* Right actions */}
					<div className="flex items-center gap-2">
						<Link
							href={`https://wa.me/${BRAND.whatsapp}`}
							target="_blank"
							rel="noopener noreferrer"
							className="btn-blue-sm"
							aria-label="Hubungi Kami via WhatsApp"
						>
							<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0">
								<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
							</svg>
							<span className="hidden sm:inline">Hubungi</span>
						</Link>
						<button
							onClick={() => setMenuOpen((p) => !p)}
							className="lg:hidden p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-all focus-ring"
							aria-expanded={menuOpen}
							aria-controls="mobile-menu"
							aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
						>
							{menuOpen ? (
								<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
									<path d="M18 6L6 18M6 6l12 12" />
								</svg>
							) : (
								<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
									<path d="M4 6h16M4 12h16M4 18h16" />
								</svg>
							)}
						</button>
					</div>
				</nav>

				{/* Mobile menu */}
				{menuOpen && (
					<div id="mobile-menu" className="lg:hidden border-t border-white/10 py-3 pb-5 animate-fade-in">
						<ul className="flex flex-col gap-1" role="list">
							{NAV_ITEMS.map((item) => (
								<li key={item.href}>
									<Link
										href={item.href}
										onClick={close}
										className="block px-4 py-3 rounded-xl text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-all focus-ring"
									>
										{item.label}
									</Link>
								</li>
							))}
						</ul>
						<div className="mt-3 px-4">
							<Link
								href={`https://wa.me/${BRAND.whatsapp}`}
								target="_blank"
								rel="noopener noreferrer"
								onClick={close}
								className="btn-blue w-full"
							>
								Hubungi Kami
							</Link>
						</div>
					</div>
				)}
			</div>
		</header>
	);
};

export default Navbar;
'''

import os
base = '/Users/rafidalkhairy/Rafid/ngoding/fe-rentalmobil/components'
with open(os.path.join(base, 'Navbar.tsx'), 'w') as f:
    f.write(content)
print('Navbar written:', content.count('\n'), 'lines')
