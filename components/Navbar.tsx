"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { NAV_LINKS } from "@/constants";
import { BRAND } from "@/config/brand";
import Button from "./Button";

const Navbar = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	return (
		<nav className="max-container padding-container relative z-30">
			{/* Top bar */}
			<div className="flexBetween py-4">
				<Link href="/">
					<Image src={BRAND.logo} alt={BRAND.name} width={74} height={29} />
				</Link>

				<ul className="hidden h-full gap-12 lg:flex">
					{NAV_LINKS.map((link) => (
						<Link
							href={link.href}
							key={link.key}
							className="regular-16 text-gray-50 flexCenter cursor-pointer pb-1.5 transition-all hover:font-bold"
						>
							{link.label}
						</Link>
					))}
				</ul>

				<div className="lg:flexCenter hidden">
					<Button
						type="button"
						title="Hubungi Kami"
						icon="/user.svg"
						variant="btn_dark_green"
					/>
				</div>

				<button
					onClick={() => setIsMenuOpen((prev) => !prev)}
					className="inline-block cursor-pointer lg:hidden"
					aria-label="Toggle menu"
				>
					<Image
						src={isMenuOpen ? "/close.svg" : "/menu.svg"}
						alt="menu"
						width={32}
						height={32}
					/>
				</button>
			</div>

			{/* Mobile drawer */}
			{isMenuOpen && (
				<div className="flex flex-col gap-4 pb-6 lg:hidden">
					{NAV_LINKS.map((link) => (
						<Link
							href={link.href}
							key={link.key}
							onClick={() => setIsMenuOpen(false)}
							className="regular-16 text-gray-50 cursor-pointer py-2 border-b border-gray-10 hover:font-bold transition-all"
						>
							{link.label}
						</Link>
					))}
					<Button
						type="button"
						title="Hubungi Kami"
						icon="/user.svg"
						variant="btn_dark_green"
						full
					/>
				</div>
			)}
		</nav>
	);
};

export default Navbar;
