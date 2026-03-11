"use client";

import Image from "next/image";
import { BRAND, buildWhatsAppUrl, DEFAULT_WA_MESSAGE } from "@/config/brand";
import Button from "./Button";

function Hero() {
	return (
		<section className="max-container padding-container flex flex-col gap-20 py-10 pb-32 md:gap-28 lg:py-20 xl:flex-row">
			<div className="hero-map" />
			{/* LEFT */}
			<div className="relative z-30 flex flex-1 flex-col xl:w-2/3">
				<Image
					src="/camp.svg"
					alt="camp"
					width={50}
					height={50}
					className="absolute left-[-5px] top-[-30px] w-10 lg:w-[50px]"
				/>
				<h1 className="bold-52 lg:bold-88">{BRAND.name}</h1>
				<p className="regular-16 mt-6 text-gray-30 xl:max-w-[520px]">
					{BRAND.tagline}
				</p>

				<div className="my-11 flex flex-wrap gap-5">
					<div className="flex items-center gap-2">
						{Array(5)
							.fill(0)
							.map((_, index) => (
								<Image
									src="/star.svg"
									key={index}
									alt="star"
									width={24}
									height={24}
								/>
							))}
					</div>
					<p className="bold-16 lg:bold-20 text-blue-70">
						5000+
						<span className="regular-16 lg:regular-20 ml-1">Pelanggan</span>
					</p>
				</div>

				<div className="flex flex-col w-full gap-3 sm:flex-row">
					<Button
						type="button"
						title="Hubungi Sekarang"
						variant="btn_green"
						onClick={() =>
							window.open(buildWhatsAppUrl(DEFAULT_WA_MESSAGE), "_blank")
						}
					/>
				</div>
			</div>

			{/* RIGHT — Daerah yang dilayani */}
			<div className="relative z-20 hidden xl:flex flex-1 items-start justify-center">
				<div className="relative z-20 flex w-[268px] flex-col gap-8 rounded-3xl bg-green-90 px-7 py-8 shadow-xl">
					<div className="flex flex-col">
						<p className="bold-20 text-gray-20">Melayani Daerah</p>
						<ul className="flex flex-col gap-2 mt-6">
							{BRAND.servingAreas.map((area) => (
								<li key={area} className="regular-16 text-white">
									{area}
								</li>
							))}
						</ul>
					</div>
				</div>
			</div>
		</section>
	);
}

export default Hero;
