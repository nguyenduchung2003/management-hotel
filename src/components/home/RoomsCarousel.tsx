'use client';

import { useRef } from 'react';
import { RoomCard } from '@/components/sections/RoomCard';
import { Icon } from '@/components/ui/Icon';
import type { Room } from '@/types/homestay';

export function RoomsCarousel({ rooms }: { rooms: Room[] }) {
	const trackRef = useRef<HTMLDivElement>(null);

	function scroll(direction: 1 | -1) {
		const track = trackRef.current;
		if (!track) return;
		const card = track.firstElementChild as HTMLElement | null;
		track.scrollBy({ left: direction * ((card?.offsetWidth ?? 384) + 24), behavior: 'smooth' });
	}

	return (
		<div className="flex flex-col gap-8">
			<div
				ref={trackRef}
				className="-mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-2 [scrollbar-width:none] lg:mx-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
			>
				{rooms.map((room) => (
					<RoomCard
						key={room.id}
						room={room}
						className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc((100%-48px)/3)]"
					/>
				))}
			</div>
			<div className="flex items-center justify-between">
				<p className="font-serif text-lg text-ink lining-nums">{rooms.length} hạng phòng</p>
				<div className="flex gap-3">
					<button
						type="button"
						aria-label="Xem phòng trước"
						onClick={() => scroll(-1)}
						className="flex size-12 items-center justify-center rounded-full border border-ink text-ink transition-colors hover:bg-ink hover:text-white"
					>
						<Icon name="chevronLeft" size={18} />
					</button>
					<button
						type="button"
						aria-label="Xem phòng tiếp theo"
						onClick={() => scroll(1)}
						className="flex size-12 items-center justify-center rounded-full border border-ink text-ink transition-colors hover:bg-ink hover:text-white"
					>
						<Icon name="chevronRight" size={18} />
					</button>
				</div>
			</div>
		</div>
	);
}
