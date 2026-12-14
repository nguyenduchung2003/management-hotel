'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';
import type { HeroSlide } from '@/types/homestay';
import { cn } from '@/utils/cn';

const AUTOPLAY_MS = 6000;

export function HeroSlider({ slides, children }: { slides: HeroSlide[]; children?: ReactNode }) {
	const [index, setIndex] = useState(0);
	const [paused, setPaused] = useState(false);
	// Quản trị có thể tắt bớt banner: giữ chỉ số trong giới hạn, không có banner thì chỉ hiện thanh đặt phòng.
	const current = slides[index] ?? slides[0];

	useEffect(() => {
		if (paused || slides.length < 2) return;
		const timer = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), AUTOPLAY_MS);
		return () => window.clearInterval(timer);
	}, [paused, slides.length]);

	if (!current) {
		return (
			<section className="relative flex flex-col bg-forest pt-36 pb-10 text-white" aria-label="Đặt phòng">
				<div className="container-site flex flex-col items-center gap-7">{children}</div>
			</section>
		);
	}

	const go = (step: number) => setIndex((i) => (i + step + slides.length) % slides.length);
	const arrowClass =
		'absolute top-1/2 z-10 hidden size-13 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 text-white transition-colors hover:bg-white hover:text-ink lg:flex';

	return (
		<section
			className="relative flex min-h-[760px] flex-col overflow-hidden bg-forest text-white lg:h-[900px]"
			aria-roledescription="carousel"
			aria-label="Giới thiệu nổi bật"
			onMouseEnter={() => setPaused(true)}
			onMouseLeave={() => setPaused(false)}
		>
			{slides.map((slide, i) => (
				<div
					key={slide.id}
					aria-hidden={i !== index}
					className={cn(
						'absolute inset-0 transition-opacity duration-1000',
						i === index ? 'opacity-100' : 'opacity-0',
					)}
				>
					<Photo src={slide.image} alt="" preload={i === 0} />
				</div>
			))}
			<div className="absolute inset-0 bg-linear-to-b from-black/50 via-black/15 to-black/60" />

			<div
				key={current.id}
				className="container-site relative flex flex-1 motion-safe:animate-fade-up flex-col items-center justify-center gap-5 pt-28 pb-10 text-center"
			>
				<p className="inline-flex items-center gap-2 border border-white/40 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em]">
					<Icon name="award" className="text-gold" />
					{current.eyebrow}
				</p>
				<h1 className="max-w-4xl font-serif text-4xl leading-tight md:text-[64px]">{current.title}</h1>
				<p className="max-w-[640px] text-base leading-[1.6] text-white/90 md:text-[17px]">
					{current.description}
				</p>
				<ButtonLink href={current.cta.href}>{current.cta.label}</ButtonLink>
			</div>

			<div className="container-site relative flex flex-col items-center gap-7 pb-10 lg:pb-14">
				<div className="flex items-center gap-2.5">
					{slides.map((slide, i) => (
						<button
							key={slide.id}
							type="button"
							aria-label={`Chuyển tới slide ${i + 1}`}
							aria-current={i === index}
							onClick={() => setIndex(i)}
							className={cn(
								'h-[3px] transition-all',
								i === index ? 'w-8 bg-gold' : 'w-4 bg-white/50 hover:bg-white',
							)}
						/>
					))}
				</div>
				{children}
			</div>

			<button type="button" aria-label="Slide trước" className={cn(arrowClass, 'left-12')} onClick={() => go(-1)}>
				<Icon name="chevronLeft" size={20} />
			</button>
			<button type="button" aria-label="Slide tiếp theo" className={cn(arrowClass, 'right-12')} onClick={() => go(1)}>
				<Icon name="chevronRight" size={20} />
			</button>
		</section>
	);
}
