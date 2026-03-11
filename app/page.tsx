import Hero from "@/components/Hero";
import MarqueeStrip from "@/components/MarqueeStrip";
import Services from "@/components/Services";
import Routes from "@/components/Routes";
import WhyUs from "@/components/WhyUs";
import HowToOrder from "@/components/HowToOrder";

export default function Home() {
	return (
		<>
			<Hero />
			<MarqueeStrip />
			<Services />
			<Routes />
			<WhyUs />
			<HowToOrder />
		</>
	);
}
