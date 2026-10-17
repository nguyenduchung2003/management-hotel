import Link from 'next/link';
import { SITE } from '@/config/site';
import { cn } from '@/utils/cn';

interface LogoProps {
	tone: 'dark' | 'light';
	onClick?: () => void;
}

export function Logo({ tone, onClick }: LogoProps) {
	return (
		<Link
			href="/"
			onClick={onClick}
			className="flex shrink-0 items-center gap-3"
			aria-label={`${SITE.name} — Trang chủ`}
		>
			<span className="flex size-11 items-center justify-center rounded-full border border-gold font-serif text-xl font-bold text-gold">
				{SITE.monogram}
			</span>
			<span className="flex flex-col gap-0.5">
				<span
					className={cn(
						'font-serif text-lg font-bold uppercase leading-none tracking-[0.08em] md:text-xl',
						tone === 'dark' ? 'text-ink' : 'text-white',
					)}
				>
					{SITE.name}
				</span>
				<span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-gold">
					{SITE.tagline}
				</span>
			</span>
		</Link>
	);
}
