'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from 'antd';
import { PriceTag } from '@/components/atoms/PriceTag';
import { AmenityList } from '@/components/molecules/AmenityList';
import type { RoomType } from '@/types/property';

interface RoomTypeCardProps {
	roomType: RoomType;
	propertyId: string;
	checkIn: string;
	checkOut: string;
	rooms: number;
	guests: number;
}

export function RoomTypeCard({
	roomType,
	propertyId,
	checkIn,
	checkOut,
	rooms,
	guests,
}: RoomTypeCardProps) {
	const bookingHref = `/booking/new?propertyId=${propertyId}&roomTypeId=${roomType.id}&checkIn=${checkIn}&checkOut=${checkOut}&rooms=${rooms}&guests=${guests}`;
	const fitsGuests = roomType.maxGuests * rooms >= guests;

	return (
		<div className="flex flex-col gap-4 rounded-xl border border-gray-100 p-4 sm:flex-row">
			<div className="relative h-44 w-full shrink-0 overflow-hidden rounded-lg sm:w-56">
				<Image
					src={roomType.images[0]}
					alt={roomType.name}
					fill
					unoptimized
					className="object-cover"
				/>
			</div>

			<div className="flex flex-1 flex-col justify-between gap-3">
				<div>
					<h3 className="font-semibold text-gray-900">{roomType.name}</h3>
					<p className="mt-1 text-sm text-gray-600">{roomType.description}</p>
					<p className="mt-1 text-xs text-gray-500">
						{roomType.bedType} · {roomType.areaM2}m² · Tối đa {roomType.maxGuests} khách
					</p>
					<AmenityList amenityIds={roomType.amenityIds} className="mt-2" />
				</div>

				<div className="flex flex-wrap items-center justify-between gap-2">
					<PriceTag amount={roomType.pricePerNight} suffix="/ đêm" />
					{fitsGuests ? (
						<Link href={bookingHref}>
							<Button type="primary">Chọn phòng</Button>
						</Link>
					) : (
						<Button disabled title="Vượt quá số khách tối đa của phòng">
							Không đủ chỗ cho {guests} khách
						</Button>
					)}
				</div>
			</div>
		</div>
	);
}
