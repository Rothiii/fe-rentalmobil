"use client";

import React from "react";
import Button from "./Button";
import { BRAND, buildWhatsAppUrl, DEFAULT_WA_MESSAGE } from "@/config/brand";

const GetApp = () => {
	return (
		<section className="flexCenter w-full flex-col pb-[100px]">
			<div className="get-app">
				<div className="z-20 flex w-full flex-1 flex-col items-start justify-center gap-12">
					<h2 className="bold-40 lg:bold-64 xl:max-w-[380px]">
						Siap Pergi? Hubungi Kami Sekarang!
					</h2>
					<p className="regular-16 text-gray-10 xl:max-w-[320px]">
						Tim kami siap melayani 24 jam. Pesan perjalanan atau tanyakan
						informasi lebih lanjut langsung via WhatsApp.
					</p>
					<div className="flex w-full flex-col gap-3 whitespace-nowrap xl:flex-row">
						<Button
							type="button"
							title="Chat via WhatsApp"
							icon="/user.svg"
							variant="btn_white"
							onClick={() =>
								window.open(buildWhatsAppUrl(DEFAULT_WA_MESSAGE), "_blank")
							}
						/>
					</div>
					<p className="regular-14 text-gray-20">
						{BRAND.phone} &bull; {BRAND.email}
					</p>
				</div>
			</div>
		</section>
	);
};

export default GetApp;
