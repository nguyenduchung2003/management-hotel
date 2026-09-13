'use client';

import { useState } from 'react';
import { DatePicker } from 'antd';
import dayjs, { type Dayjs } from 'dayjs';
import { RoomTypeCard } from '@/components/organisms/RoomTypeCard';
import { RoomGuestSelector, type RoomGuestValue } from '@/components/molecules/RoomGuestSelector';
import type { RoomType } from '@/types/property';

const { RangePicker } = DatePicker;

interface PropertyBookingPanelProps {
	propertyId: string;
	roomTypes: RoomType[];
}

export function PropertyBookingPanel({ propertyId, roomTypes }: PropertyBookingPanelProps) {
	const [dates, setDates] = useState<[Dayjs, Dayjs]>([
		dayjs().add(1, 'day'),
		dayjs().add(3, 'day'),
	]);
	const [roomGuest, setRoomGuest] = useState<RoomGuestValue>({
		rooms: 1,
		adults: 2,
		children: 0,
	});

	const guests = roomGuest.adults + roomGuest.children;

	return (
		<div>
			<div className="flex flex-col gap-3 rounded-xl border border-gray-100 bg-white p-4 sm:flex-row sm:items-center">
				<RangePicker
					value={dates}
					onChange={(value) => {
						if (value && value[0] && value[1]) setDates([value[0], value[1]]);
					}}
					format="DD/MM/YYYY"
				/>
				<RoomGuestSelector value={roomGuest} onChange={setRoomGuest} />
			</div>

			<div className="mt-5 flex flex-col gap-4">
				{roomTypes.map((roomType) => (
					<RoomTypeCard
						key={roomType.id}
						roomType={roomType}
						propertyId={propertyId}
						checkIn={dates[0].format('YYYY-MM-DD')}
						checkOut={dates[1].format('YYYY-MM-DD')}
						rooms={roomGuest.rooms}
						guests={guests}
					/>
				))}
			</div>
		</div>
	);
}
