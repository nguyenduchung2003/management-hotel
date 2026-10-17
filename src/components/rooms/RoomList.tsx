'use client';

import { Select } from 'antd';
import { useMemo, useState } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { FilterTabs } from '@/components/ui/FilterTabs';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';
import { ROUTES } from '@/config/site';
import type { Amenity, Room, RoomCategory } from '@/types/homestay';
import { cn } from '@/utils/cn';
import { formatVND } from '@/utils/money';

type CategoryFilter = 'all' | RoomCategory;
type SortKey = 'price-asc' | 'price-desc' | 'size-desc';

const CATEGORY_LABELS: Record<RoomCategory, string> = {
	standard: 'Tiêu chuẩn',
	deluxe: 'Deluxe',
	suite: 'Suite',
	family: 'Gia đình',
	duplex: 'Duplex',
};

const SORTERS: Record<SortKey, (a: Room, b: Room) => number> = {
	'price-asc': (a, b) => a.basePrice - b.basePrice,
	'price-desc': (a, b) => b.basePrice - a.basePrice,
	'size-desc': (a, b) => b.areaM2 - a.areaM2,
};

function RoomListItem({ room, amenities, reverse }: { room: Room; amenities: Amenity[]; reverse: boolean }) {
	const highlights = amenities.filter((amenity) => room.amenityIds.includes(amenity.id)).slice(0, 5);
	const facts = [
		{ icon: 'area', label: `${room.areaM2} m²` },
		{ icon: 'users', label: `${room.maxAdults} khách` },
		{ icon: 'bed', label: room.bedType },
		{ icon: 'eye', label: room.view },
	] as const;

	return (
		<article className="grid border border-line bg-white lg:grid-cols-2">
			<div className={cn('relative min-h-[280px] bg-forest lg:min-h-[440px]', reverse && 'lg:order-2')}>
				<Photo src={room.images[0]} alt={room.name} sizes="(min-width: 1024px) 600px, 100vw" />
			</div>
			<div className="flex flex-col justify-center gap-4 p-7 md:p-12">
				<p className="eyebrow">{CATEGORY_LABELS[room.category]}</p>
				<h2 className="font-serif text-[28px] text-forest md:text-[32px]">{room.name}</h2>
				<ul className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-ink lining-nums">
					{facts.map((fact) => (
						<li key={fact.icon} className="flex items-center gap-1.5">
							<Icon name={fact.icon} className="text-gold" />
							{fact.label}
						</li>
					))}
				</ul>
				<p className="text-sm leading-[1.7]">{room.summary}</p>
				<ul className="flex flex-wrap gap-5 text-muted">
					{highlights.map((amenity) => (
						<li key={amenity.id} className="flex flex-col items-center gap-1.5 text-[11px]">
							<Icon name={amenity.icon} size={20} />
							{amenity.label.split(' ').slice(0, 2).join(' ')}
						</li>
					))}
				</ul>
				<hr className="border-line" />
				<div className="flex flex-wrap items-center justify-between gap-4">
					<p className="flex items-baseline gap-1.5">
						<span className="text-[13px] text-muted">Từ</span>
						<span className="font-serif text-[28px] font-bold text-gold lining-nums">
							{formatVND(room.basePrice)}
						</span>
						<span className="text-[13px] text-muted">/ đêm</span>
					</p>
					<div className="flex gap-2.5">
						<ButtonLink href={ROUTES.room(room.slug)} variant="outline-dark" size="sm">
							Chi tiết
						</ButtonLink>
						<ButtonLink href={`${ROUTES.room(room.slug)}#dat-phong`} size="sm">
							Đặt ngay
						</ButtonLink>
					</div>
				</div>
			</div>
		</article>
	);
}

export function RoomList({ rooms, amenities }: { rooms: Room[]; amenities: Amenity[] }) {
	const [category, setCategory] = useState<CategoryFilter>('all');
	const [sort, setSort] = useState<SortKey>('price-asc');

	const options = useMemo(() => {
		const present = Object.keys(CATEGORY_LABELS).filter((key) =>
			rooms.some((room) => room.category === key),
		) as RoomCategory[];
		return [
			{ value: 'all' as const, label: `Tất cả (${rooms.length})` },
			...present.map((key) => ({ value: key, label: CATEGORY_LABELS[key] })),
		];
	}, [rooms]);

	const visible = useMemo(
		() =>
			rooms
				.filter((room) => category === 'all' || room.category === category)
				.sort(SORTERS[sort]),
		[rooms, category, sort],
	);

	return (
		<div className="flex flex-col gap-8">
			<div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
				<FilterTabs label="Lọc theo hạng phòng" options={options} value={category} onChange={setCategory} />
				<Select<SortKey>
					value={sort}
					onChange={setSort}
					aria-label="Sắp xếp"
					className="w-full md:w-60"
					options={[
						{ value: 'price-asc', label: 'Giá thấp → cao' },
						{ value: 'price-desc', label: 'Giá cao → thấp' },
						{ value: 'size-desc', label: 'Diện tích lớn nhất' },
					]}
				/>
			</div>
			{visible.map((room, index) => (
				<RoomListItem key={room.id} room={room} amenities={amenities} reverse={index % 2 === 1} />
			))}
		</div>
	);
}
