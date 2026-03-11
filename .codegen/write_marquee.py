content = '''\
import { SERVICES } from "@/config/data";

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
				className="flex whitespace-nowrap"
				style={{
					animation: "marquee 30s linear infinite",
				}}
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
'''

import os
base = '/Users/rafidalkhairy/Rafid/ngoding/fe-rentalmobil/components'
with open(os.path.join(base, 'MarqueeStrip.tsx'), 'w') as f:
    f.write(content)
print('MarqueeStrip written:', content.count('\n'), 'lines')
