import Image from 'next/image';
import { cn } from '@/utils/cn';

interface PhotoProps {
	src: string;
	alt: string;
	sizes?: string;
	preload?: boolean;
	className?: string;
}

/** Ảnh phủ kín khung cha (cha cần `relative` + kích thước). */
export function Photo({ src, alt, sizes = '100vw', preload, className }: PhotoProps) {
	return (
		<Image
			src={src}
			alt={alt}
			fill
			sizes={sizes}
			preload={preload}
			// Ảnh mock từ picsum có redirect — bỏ tối ưu; ảnh thật trong /public sẽ được tối ưu.
			unoptimized={src.startsWith('http') || src.startsWith('/uploads/')}
			className={cn('object-cover', className)}
		/>
	);
}
