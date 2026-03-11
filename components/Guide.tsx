"use client";

import { ROUTES } from "@/constants";
import { BRAND, buildWhatsAppUrl, DEFAULT_WA_MESSAGE } from "@/config/brand";
import Image from "next/image";
import React from "react";
import Button from "./Button";

const Guide = () => {
	return (
		<section id="rute" className="flexCenter flex-col pb-10">
			<div className="padding-container max-container w-full pb-16">
				<Image src="/camp.svg" alt="camp" width={50} height={50} />
				<p className="uppercase regular-18 -mt-1 mb-3 text-green-50">
					Kami disini untuk Anda
				</p>
				<div className="flex flex-col flex-wrap justify-between gap-5 lg:gap-10">
					<h2 className="bold-40 lg:bold-64">Rute Perjalanan</h2>
					<p className="regular-16 text-gray-30 xl:max-w-[520px] text-justify">
						Nikmati perjalanan yang nyaman dengan estimasi waktu yang akurat.
						Kami melayani berbagai rute populer di Kalimantan Timur dengan
						layanan terpercaya.
					</p>
				</div>
			</div>

			{/* Routes List */}
			<div className="max-container padding-container w-full">
				<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
					{ROUTES.map((route, index) => (
						<div
							key={index}
							className="bg-white rounded-2xl p-6 shadow-lg border border-gray-10 hover:shadow-xl transition-shadow duration-300"
						>
							<div className="flex items-center justify-between">
								<div className="flex items-center gap-3">
									<div className="w-3 h-3 bg-green-50 rounded-full"></div>
									<span className="bold-18 text-gray-90">{route.from}</span>
								</div>
								<div className="flex items-center gap-2">
									<span className="text-gray-30">→</span>
								</div>
								<div className="flex items-center gap-3">
									<span className="bold-18 text-gray-90">{route.to}</span>
									<div className="w-3 h-3 bg-orange-50 rounded-full"></div>
								</div>
							</div>

							<div className="flex justify-between items-center pt-4 border-t border-gray-10">
								<div className="text-center">
									<p className="regular-14 text-gray-30">Estimasi Waktu</p>
									<p className="bold-16 text-green-50">{route.duration}</p>
								</div>
								<div className="text-center">
									<p className="regular-14 text-gray-30">Jarak</p>
									<p className="bold-16 text-blue-70">{route.distance}</p>
								</div>
							</div>
						</div>
					))}
				</div>
				<div className="mt-8 flex items-center gap-4">
					<div className="flex-1 border-t border-gray-10" />
					<p className="regular-14 text-gray-30 whitespace-nowrap">
						Dan rute lainnya di sekitar Kalimantan Timur
					</p>
					<div className="flex-1 border-t border-gray-10" />
				</div>
			</div>

			<div className="mt-10 text-center flex flex-col items-center gap-3">
				<p className="regular-16 text-gray-30">
					Masih bingung atau mau bertanya informasi lebih lanjut? Hubungi kami
					sekarang juga!
				</p>
				<Button
					type="button"
					title="Hubungi Sekarang"
					variant="btn_green"
					onClick={() =>
						window.open(buildWhatsAppUrl(DEFAULT_WA_MESSAGE), "_blank")
					}
				/>
			</div>
		</section>
	);
};

export default Guide;
