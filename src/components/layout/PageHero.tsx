import Link from 'next/link';
import { Photo } from '@/components/ui/Photo';

interface PageHeroProps {
	title: string;
	subtitle?: string;
	image: string;
}

export function PageHero({ title, subtitle, image }: PageHeroProps) {
	return (
		<section className="relative flex h-[420px] items-center overflow-hidden bg-forest text-white md:h-[520px]">
			<Photo src={image} alt="" preload />
			<div className="absolute inset-0 bg-black/40" />
			<div className="container-site relative flex flex-col items-center gap-4 pt-16 text-center lg:pt-24">
				<nav aria-label="Breadcrumb" className="text-xs font-semibold uppercase tracking-[0.2em]">
					<Link href="/" className="hover:text-gold">
						Trang chủ
					</Link>
					<span className="mx-3" aria-hidden="true">
						/
					</span>
					<span aria-current="page">{title}</span>
				</nav>
				<h1 className="font-serif text-4xl md:text-6xl">{title}</h1>
				{subtitle && <p className="max-w-[640px] text-base text-white/90">{subtitle}</p>}
			</div>
		</section>
	);
}
