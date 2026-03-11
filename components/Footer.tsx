import { FOOTER_CONTACT_INFO, FOOTER_LINKS, SOCIALS } from "@/constants";
import { BRAND } from "@/config/brand";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
	return (
		<footer id="contact" className="flexCenter mt-24">
			<div className="padding-container max-container flex w-full flex-col gap-14">
				{/* Main footer content */}
				<div className="flex flex-col items-start justify-center gap-[10%] md:flex-row">
					{/* Brand */}
					<div className="flex max-w-[200px] flex-1 flex-col items-start">
						<Link href="/">
							<Image src={BRAND.logo} alt={BRAND.name} width={74} height={29} />
						</Link>
						<p className="regular-14 mt-4 text-gray-30">{BRAND.name}</p>
						<p className="regular-12 mt-2 text-gray-30">
							{BRAND.tagline.slice(0, 80)}...
						</p>
					</div>

					{/* Link columns */}
					<div className="flex flex-wrap gap-10 sm:justify-between md:flex-1">
						{FOOTER_LINKS.map((section) => (
							<div
								key={section.title}
								className="flex flex-1 flex-col items-start gap-6"
							>
								<h4 className="bold-20 whitespace-nowrap text-gray-90">
									{section.title}
								</h4>
								{section.links.map((link) => (
									<Link
										key={link}
										href="/"
										className="regular-14 whitespace-nowrap text-gray-30 hover:font-semibold"
									>
										{link}
									</Link>
								))}
							</div>
						))}

						{/* Contact */}
						<div className="flex flex-1 flex-col items-start gap-6">
							<h4 className="bold-20 whitespace-nowrap text-gray-90">
								{FOOTER_CONTACT_INFO.title}
							</h4>
							{[
								{ label: "Admin Officer", value: BRAND.phone },
								{ label: "Email Officer", value: BRAND.email },
							].map((item) => (
								<div
									key={item.label}
									className="flex flex-col items-start gap-1"
								>
									<p className="regular-14 text-gray-30">{item.label}</p>
									<p className="regular-14 font-semibold text-gray-90">
										{item.value}
									</p>
								</div>
							))}
						</div>

						{/* Socials */}
						<div className="flex flex-col items-start gap-6">
							<h4 className="bold-20 text-gray-90">{SOCIALS.title}</h4>
							<ul className="flex gap-4">
								{SOCIALS.links.map((icon) => (
									<li key={icon}>
										<Link href="/">
											<Image src={icon} alt={icon} width={24} height={24} />
										</Link>
									</li>
								))}
							</ul>
						</div>
					</div>
				</div>

				<div className="border bg-gray-20" />
				<p className="regular-14 w-full text-center text-gray-30">
					{BRAND.yearFounded} | {BRAND.name} | All rights reserved
				</p>
			</div>
		</footer>
	);
};

export default Footer;
