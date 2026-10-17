import Link from 'next/link';
import type { ButtonHTMLAttributes, ComponentProps } from 'react';
import { cn } from '@/utils/cn';

type Variant = 'primary' | 'outline-dark' | 'outline-light' | 'secondary';
type Size = 'md' | 'sm';

interface StyleProps {
	variant?: Variant;
	size?: Size;
	block?: boolean;
}

const VARIANTS: Record<Variant, string> = {
	primary: 'bg-gold text-white hover:bg-gold-dark',
	'outline-dark': 'border border-ink text-ink hover:bg-ink hover:text-white',
	'outline-light': 'border border-white text-white hover:bg-white hover:text-ink',
	secondary: 'bg-forest text-white hover:bg-forest/90',
};

const SIZES: Record<Size, string> = {
	md: 'px-7 py-3.5',
	sm: 'px-5 py-2.5',
};

export function buttonClass({ variant = 'primary', size = 'md', block = false }: StyleProps = {}) {
	return cn(
		'inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
		VARIANTS[variant],
		SIZES[size],
		block && 'w-full',
	);
}

export function Button({
	variant,
	size,
	block,
	className,
	type = 'button',
	...props
}: StyleProps & ButtonHTMLAttributes<HTMLButtonElement>) {
	return (
		<button
			type={type}
			className={cn(buttonClass({ variant, size, block }), className)}
			{...props}
		/>
	);
}

export function ButtonLink({
	variant,
	size,
	block,
	className,
	...props
}: StyleProps & ComponentProps<typeof Link>) {
	return <Link className={cn(buttonClass({ variant, size, block }), className)} {...props} />;
}
