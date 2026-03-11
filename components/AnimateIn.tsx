"use client";

import { useEffect, useRef, useState } from "react";

type Animation =
	| "fade-up"
	| "fade-in"
	| "slide-left"
	| "slide-right"
	| "scale-in";

const animClass: Record<Animation, string> = {
	"fade-up": "animate-fade-in-up",
	"fade-in": "animate-fade-in",
	"slide-left": "animate-slide-in-left",
	"slide-right": "animate-slide-in-right",
	"scale-in": "animate-scale-in",
};

interface Props {
	children: React.ReactNode;
	className?: string;
	animation?: Animation;
	delay?: number; // ms
	threshold?: number; // 0–1, default 0.1
}

/**
 * AnimateIn — wraps children with an IntersectionObserver-driven entrance animation.
 * Elements start invisible (opacity-0) and animate in once they enter the viewport.
 * animation-fill-mode: both keeps elements in their final state after animation ends.
 */
export default function AnimateIn({
	children,
	className = "",
	animation = "fade-up",
	delay = 0,
	threshold = 0.1,
}: Props) {
	const ref = useRef<HTMLDivElement>(null);
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const obs = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setVisible(true);
					obs.disconnect();
				}
			},
			{ threshold },
		);
		obs.observe(el);
		return () => obs.disconnect();
	}, [threshold]);

	return (
		<div
			ref={ref}
			className={`${className} ${visible ? animClass[animation] : "opacity-0"}`}
			style={delay ? { animationDelay: `${delay}ms` } : undefined}
		>
			{children}
		</div>
	);
}
