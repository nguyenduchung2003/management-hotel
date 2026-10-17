import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';
import { ROUTES } from '@/config/site';
import type { Room } from '@/types/homestay';
import { cn } from '@/utils/cn';
import { formatVND } from '@/utils/money';

export function RoomMeta({ room, tone = 'dark' }: { room: Room; tone?: 'dark' | 'light' }) {
	const items = [
		{ icon: 'users', label: `${room.maxAdults} khách` },
		{ icon: 'area', label: `${room.areaM2} m²` },
		{ icon: 'bed', label: room.bedType },
	] as const;

	return (
		<ul
			className={cn(
				'flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs lining-nums',
				tone === 'light' ? 'text-white' : 'text-ink',
			)}
		>
			{items.map((item) => (
				<li key={item.icon} className="flex items-center gap-1.5">
					<Icon name={item.icon} size={14} className="text-gold" />
					{item.label}
				</li>
			))}
		</ul>
	);
}

export function RoomCard({ room, className }: { room: Room; className?: string }) {
	return (
		<Link
			href={ROUTES.room(room.slug)}
			className={cn(
				'group relative flex h-[460px] flex-col justify-end overflow-hidden bg-forest p-7 text-white md:h-[520px] md:p-8',
				className,
			)}
		>
			<Photo
				src={room.images[0]}
				alt={room.name}
				sizes="(min-width: 1024px) 384px, 85vw"
				className="transition-transform duration-700 group-hover:scale-105"
			/>
			<div className="absolute inset-0 bg-linear-to-b from-transparent from-30% to-black/80" />
			<div className="relative flex flex-col gap-3">
				<h3 className="font-serif text-[28px] leading-tight">{room.name}</h3>
				<RoomMeta room={room} tone="light" />
				<p className="line-clamp-2 text-[13px] leading-[1.6] text-white/85">{room.summary}</p>
				<div className="flex items-center justify-between gap-4">
					<span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-gold">
						Xem chi tiết
						<Icon name="arrowRight" className="transition-transform group-hover:translate-x-1" />
					</span>
					<span className="text-xs text-white/75">
						Từ{' '}
						<b className="font-serif text-lg text-white lining-nums">{formatVND(room.basePrice)}</b>
					</span>
				</div>
			</div>
		</Link>
	);
}
