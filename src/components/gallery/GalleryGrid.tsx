'use client';

import { useMemo, useState } from 'react';
import { Lightbox } from '@/components/sections/Lightbox';
import { FilterTabs } from '@/components/ui/FilterTabs';
import { Photo } from '@/components/ui/Photo';
import type { GalleryCategory, GalleryImage } from '@/types/homestay';
import { cn } from '@/utils/cn';

type Filter = 'all' | GalleryCategory;

const FILTERS: { value: Filter; label: string }[] = [
	{ value: 'all', label: 'Tất cả' },
	{ value: 'rooms', label: 'Phòng nghỉ' },
	{ value: 'common', label: 'Không gian chung' },
	{ value: 'dining', label: 'Ẩm thực' },
	{ value: 'spa', label: 'Spa' },
	{ value: 'old-quarter', label: 'Phố cổ Hà Nội' },
];

const ASPECT: Record<GalleryImage['orientation'], string> = {
	portrait: 'aspect-[3/4]',
	landscape: 'aspect-[3/2]',
	square: 'aspect-square',
};

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
	const [filter, setFilter] = useState<Filter>('all');
	const [index, setIndex] = useState<number | null>(null);

	const visible = useMemo(
		() => images.filter((image) => filter === 'all' || image.category === filter),
		[images, filter],
	);

	return (
		<div className="flex flex-col items-center gap-10">
			<FilterTabs
				label="Lọc ảnh"
				options={FILTERS}
				value={filter}
				onChange={(value) => {
					setFilter(value);
					setIndex(null);
				}}
			/>
			<div className="w-full columns-1 gap-4 sm:columns-2 lg:columns-3">
				{visible.map((image, i) => (
					<button
						key={image.id}
						type="button"
						onClick={() => setIndex(i)}
						className={cn('group relative mb-4 block w-full overflow-hidden bg-forest', ASPECT[image.orientation])}
						aria-label={`Xem ảnh: ${image.caption}`}
					>
						<Photo
							src={image.src}
							alt={image.caption}
							sizes="(min-width: 1024px) 389px, (min-width: 640px) 50vw, 100vw"
							className="transition-transform duration-700 group-hover:scale-105"
						/>
						<span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent px-4 pt-10 pb-3 text-left text-sm font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
							{image.caption}
						</span>
					</button>
				))}
			</div>
			<Lightbox
				images={visible.map((image) => ({ src: image.src, caption: image.caption }))}
				index={index}
				onClose={() => setIndex(null)}
				onChange={setIndex}
			/>
		</div>
	);
}
