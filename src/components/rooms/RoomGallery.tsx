'use client';

import { useState } from 'react';
import { Lightbox } from '@/components/sections/Lightbox';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';

const CAPTIONS = ['Toàn cảnh phòng', 'Phòng ngủ', 'Góc thư giãn', 'Góc làm việc', 'Phòng tắm'];

export function RoomGallery({ name, images }: { name: string; images: string[] }) {
	const [index, setIndex] = useState<number | null>(null);
	const items = images.map((src, i) => ({ src, caption: `${name} – ${CAPTIONS[i] ?? `Ảnh ${i + 1}`}` }));
	const [main, ...rest] = items;
	const thumbs = rest.slice(0, 4);

	return (
		<>
			<div className="grid gap-3 md:grid-cols-[7fr_5fr]">
				<button
					type="button"
					onClick={() => setIndex(0)}
					className="relative aspect-[700/480] overflow-hidden bg-forest"
					aria-label={`Xem ảnh: ${main.caption}`}
				>
					<Photo src={main.src} alt={main.caption} preload sizes="(min-width: 1024px) 700px, 100vw" />
				</button>
				<div className="hidden grid-cols-2 gap-3 md:grid">
					{thumbs.map((item, i) => {
						const isLast = i === thumbs.length - 1;
						return (
							<button
								key={item.src}
								type="button"
								onClick={() => setIndex(i + 1)}
								className="relative overflow-hidden bg-forest"
								aria-label={isLast ? `Xem tất cả ${items.length} ảnh` : `Xem ảnh: ${item.caption}`}
							>
								<Photo src={item.src} alt={item.caption} sizes="240px" />
								{isLast && (
									<span className="absolute inset-0 flex items-center justify-center bg-black/45">
										<span className="flex items-center gap-2 border border-white px-4 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-white">
											<Icon name="grid" />
											Xem {items.length} ảnh
										</span>
									</span>
								)}
							</button>
						);
					})}
				</div>
				<button
					type="button"
					onClick={() => setIndex(0)}
					className="flex items-center justify-center gap-2 border border-ink py-3 text-xs font-bold uppercase tracking-[0.1em] text-ink md:hidden"
				>
					<Icon name="grid" />
					Xem {items.length} ảnh
				</button>
			</div>
			<Lightbox images={items} index={index} onClose={() => setIndex(null)} onChange={setIndex} />
		</>
	);
}
