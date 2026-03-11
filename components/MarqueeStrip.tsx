const ITEMS = [
	"5.000+ Perjalanan",
	"Armada Terawat",
	"Harga Transparan",
	"Layanan 24 Jam",
	"Tanpa Aplikasi",
	"Dipercaya Ribuan Pelanggan",
	"Pengemudi Andal",
	"Kalimantan Timur",
	"Tanpa Biaya Tersembunyi",
	"AC & Nyaman",
];

// Duplicate items for seamless loop
const MARQUEE = [...ITEMS, ...ITEMS];

export default function MarqueeStrip() {
	return (
		<div className="bg-blue-600 py-3.5 overflow-hidden" aria-hidden="true">
			<div
				className="flex animate-marquee whitespace-nowrap"
			>
				{MARQUEE.map((item, i) => (
					<span
						key={i}
						className="inline-flex items-center gap-3 text-white text-sm font-semibold px-6 shrink-0"
					>
						{item}
						<span className="w-1 h-1 rounded-full bg-blue-300 inline-block shrink-0" />
					</span>
				))}
			</div>
		</div>
	);
}
