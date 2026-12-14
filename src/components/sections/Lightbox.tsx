'use client';

import Image from 'next/image';
import { useEffect } from 'react';
import { Icon } from '@/components/ui/Icon';

interface LightboxProps {
	images: { src: string; caption: string }[];
	index: number | null;
	onClose: () => void;
	onChange: (index: number) => void;
}

export function Lightbox({ images, index, onClose, onChange }: LightboxProps) {
	const open = index !== null;

	useEffect(() => {
		if (index === null) return;
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') onClose();
			if (event.key === 'ArrowRight') onChange((index + 1) % images.length);
			if (event.key === 'ArrowLeft') onChange((index - 1 + images.length) % images.length);
		};
		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	}, [index, images.length, onChange, onClose]);

	if (!open) return null;
	const current = images[index];
	const navClass =
		'absolute top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 text-white transition-colors hover:bg-white hover:text-ink';

	return (
		<div
			role="dialog"
			aria-modal="true"
			aria-label={current.caption}
			className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4"
			onClick={onClose}
		>
			<button
				type="button"
				onClick={onClose}
				aria-label="Đóng"
				className="absolute top-4 right-4 flex size-11 items-center justify-center text-white"
			>
				<Icon name="close" size={28} />
			</button>
			<figure
				className="relative flex h-[80vh] w-full max-w-5xl flex-col"
				onClick={(event) => event.stopPropagation()}
			>
				<div className="relative flex-1">
					<Image
						src={current.src}
						alt={current.caption}
						fill
						sizes="(min-width: 1024px) 1024px, 100vw"
						unoptimized={current.src.startsWith('http') || current.src.startsWith('/uploads/')}
						className="object-contain"
					/>
				</div>
				<figcaption className="pt-3 text-center text-sm text-white/85 lining-nums">
					{current.caption} · {index + 1}/{images.length}
				</figcaption>
			</figure>
			<button
				type="button"
				aria-label="Ảnh trước"
				className={`${navClass} left-4`}
				onClick={(event) => {
					event.stopPropagation();
					onChange((index - 1 + images.length) % images.length);
				}}
			>
				<Icon name="chevronLeft" size={22} />
			</button>
			<button
				type="button"
				aria-label="Ảnh tiếp theo"
				className={`${navClass} right-4`}
				onClick={(event) => {
					event.stopPropagation();
					onChange((index + 1) % images.length);
				}}
			>
				<Icon name="chevronRight" size={22} />
			</button>
		</div>
	);
}
