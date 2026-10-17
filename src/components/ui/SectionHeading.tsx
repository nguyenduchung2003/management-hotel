import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export function GoldDivider({ className }: { className?: string }) {
	return <span aria-hidden="true" className={cn('block h-0.5 w-15 bg-gold', className)} />;
}

interface SectionHeadingProps {
	eyebrow: string;
	title: string;
	description?: string;
	align?: 'center' | 'left';
	tone?: 'dark' | 'light';
	as?: 'h1' | 'h2';
	action?: ReactNode;
}

export function SectionHeading({
	eyebrow,
	title,
	description,
	align = 'center',
	tone = 'dark',
	as: Tag = 'h2',
	action,
}: SectionHeadingProps) {
	const centered = align === 'center';

	return (
		<div
			className={cn(
				'flex gap-6',
				centered ? 'flex-col items-center text-center' : 'flex-col md:flex-row md:items-end md:justify-between',
			)}
		>
			<div className={cn('flex flex-col gap-3.5', centered && 'items-center')}>
				<p className="eyebrow">{eyebrow}</p>
				<Tag
					className={cn(
						'font-serif text-3xl leading-tight md:text-[44px]',
						tone === 'dark' ? 'text-forest' : 'text-white',
					)}
				>
					{title}
				</Tag>
				<GoldDivider />
				{description && (
					<p
						className={cn(
							'max-w-[680px] text-[15px] leading-[1.7]',
							tone === 'dark' ? 'text-body' : 'text-white/80',
						)}
					>
						{description}
					</p>
				)}
			</div>
			{action}
		</div>
	);
}
