"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { BRAND, buildWhatsAppUrl, DEFAULT_WA_MESSAGE } from "@/config/brand";

const NAV_ITEMS = [
	{ label: "Beranda", href: "#beranda" },
	{ label: "Layanan", href: "#layanan" },
	{ label: "Cek Rute", href: "#rute" },
	{ label: "Cara Pesan", href: "#cara-pesan" },
] as const;

const Navbar = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [isScrolled, setIsScrolled] = useState(false);

	// Add shadow when page is scrolled
	useEffect(() => {
		const onScroll = () => setIsScrolled(window.scrollY > 8);
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	// Close menu on resize to desktop
	useEffect(() => {
		const onResize = () => {
			if (window.innerWidth >= 1024) setIsMenuOpen(false);
		};
		window.addEventListener("resize", onResize);
		return () => window.removeEventListener("resize", onResize);
	}, []);

	const closeMenu = () => setIsMenuOpen(false);

	return (
		<header
			className={`fixed top-0 inset-x-0 z-50 bg-white transition-shadow duration-200 ${
				isScrolled ? "shadow-navbar" : "border-b border-neutral-100"
			}`}
			role="banner"
		>
			<div className="container-main">
				<nav
					className="flex items-center justify-between h-[72px]"
					role="navigation"
					aria-label="Navigasi utama"
				>
					{/* ── Logo ── */}
					<Link
						href="#beranda"
						onClick={closeMenu}
						className="flex items-center gap-3 focus-ring"
						aria-label={`${BRAND.name} — Kembali ke beranda`}
					>
						<Image
							src={BRAND.logo}
							alt=""
							width={36}
							height={36}
							aria-hidden="true"
						/>
						<span className="font-bold text-lg text-neutral-900 leading-tight">
							{BRAND.name}
						</span>
					</Link>

					{/* ── Desktop Nav links ── */}
					<ul className="hidden lg:flex items-center gap-1" role="list">
						{NAV_ITEMS.map((item) => (
							<li key={item.href}>
								<Link
									href={item.href}
									className="px-4 py-2 rounded-xl text-sm font-semibold text-neutral-600
                             hover:text-primary-800 hover:bg-primary-50
                             transition-colors duration-150 focus-ring"
								>
									{item.label}
								</Link>
							</li>
						))}
					</ul>

					{/* ── Desktop CTA + Mobile hamburger ── */}
					<div className="flex items-center gap-2">
						{/* Mobile: WhatsApp icon only */}
						<a
							href={buildWhatsAppUrl(DEFAULT_WA_MESSAGE)}
							target="_blank"
							rel="noopener noreferrer"
							className="lg:hidden p-2 rounded-xl text-[#25D366] hover:bg-green-50 transition-colors focus-ring"
							aria-label="Hubungi kami via WhatsApp"
						>
							<svg
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="currentColor"
								aria-hidden="true"
							>
								<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
							</svg>
						</a>

						{/* Desktop: full button */}
						<Link
							href="#contact"
							className="hidden lg:inline-flex btn-primary-sm"
						>
							<span aria-hidden="true">💬</span>
							Hubungi Kami
						</Link>

						<button
							onClick={() => setIsMenuOpen((prev) => !prev)}
							className="lg:hidden p-2 rounded-xl text-neutral-700 hover:bg-neutral-100
                         transition-colors focus-ring"
							aria-expanded={isMenuOpen}
							aria-controls="mobile-menu"
							aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
						>
							{isMenuOpen ? (
								<svg
									width="22"
									height="22"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2.5"
									strokeLinecap="round"
									aria-hidden="true"
								>
									<path d="M18 6L6 18M6 6l12 12" />
								</svg>
							) : (
								<svg
									width="22"
									height="22"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2.5"
									strokeLinecap="round"
									aria-hidden="true"
								>
									<path d="M4 6h16M4 12h16M4 18h16" />
								</svg>
							)}
						</button>
					</div>
				</nav>

				{/* ── Mobile drawer ── */}
				{isMenuOpen && (
					<div
						id="mobile-menu"
						className="lg:hidden border-t border-neutral-100 py-4 pb-5"
					>
						<ul className="flex flex-col gap-1" role="list">
							{NAV_ITEMS.map((item) => (
								<li key={item.href}>
									<Link
										href={item.href}
										onClick={closeMenu}
										className="block px-4 py-3 rounded-xl text-base font-semibold text-neutral-700
                               hover:text-primary-800 hover:bg-primary-50 transition-colors focus-ring"
									>
										{item.label}
									</Link>
								</li>
							))}
							<li className="pt-3">
								<Link
									href="#contact"
									onClick={closeMenu}
									className="btn-primary w-full"
								>
									<span aria-hidden="true">💬</span>
									Hubungi Kami
								</Link>
							</li>
						</ul>
					</div>
				)}
			</div>
		</header>
	);
};

export default Navbar;
