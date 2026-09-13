'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AutoComplete, DatePicker } from 'antd';
import { EnvironmentOutlined, SearchOutlined } from '@ant-design/icons';
import dayjs, { type Dayjs } from 'dayjs';
import { getCities } from '@/repository/propertyRepository';
import { RoomGuestSelector, type RoomGuestValue } from '@/components/molecules/RoomGuestSelector';

function capitalize(text: string): string {
	return text.charAt(0).toUpperCase() + text.slice(1);
}

function formatDayBox(date: Dayjs): string {
	return `${capitalize(date.format('dddd'))} ${date.format('DD-MM-YYYY')}`;
}

interface SearchBarProps {
	initialCity?: string;
	initialGuests?: number;
	initialCheckIn?: string;
	initialCheckOut?: string;
	className?: string;
}

export function SearchBar({
	initialCity,
	initialGuests = 2,
	initialCheckIn,
	initialCheckOut,
	className,
}: SearchBarProps) {
	const router = useRouter();
	const cities = getCities();

	const [destination, setDestination] = useState(initialCity ?? '');
	const [checkIn, setCheckIn] = useState<Dayjs>(
		initialCheckIn ? dayjs(initialCheckIn) : dayjs().add(1, 'day'),
	);
	const [checkOut, setCheckOut] = useState<Dayjs>(
		initialCheckOut ? dayjs(initialCheckOut) : dayjs().add(2, 'day'),
	);
	const [roomGuest, setRoomGuest] = useState<RoomGuestValue>({
		rooms: 1,
		adults: initialGuests,
		children: 0,
	});

	const nights = Math.max(1, checkOut.diff(checkIn, 'day'));

	function handleSearch() {
		const params = new URLSearchParams();
		if (destination) params.set('city', destination);
		params.set('checkIn', checkIn.format('YYYY-MM-DD'));
		params.set('checkOut', checkOut.format('YYYY-MM-DD'));
		params.set('guests', String(roomGuest.adults + roomGuest.children));
		params.set('rooms', String(roomGuest.rooms));
		router.push(`/search?${params.toString()}`);
	}

	return (
		<div
			className={`flex flex-col overflow-hidden rounded-2xl bg-white shadow-xl md:flex-row md:items-stretch md:divide-x md:divide-gray-200 ${className ?? ''}`}
		>
			<div className="flex flex-1 items-center gap-2 px-4 py-3">
				<EnvironmentOutlined className="text-gray-400" />
				<AutoComplete
					value={destination}
					onChange={setDestination}
					options={cities.map((city) => ({ value: city }))}
					filterOption={(input, option) =>
						(option?.value as string).toLowerCase().includes(input.toLowerCase())
					}
					placeholder="Bạn muốn đến đâu?"
					variant="borderless"
					className="w-full"
				/>
			</div>

			<div className="flex items-center gap-1 px-4 py-3">
				<DatePicker
					value={checkIn}
					onChange={(date) => {
						if (!date) return;
						setCheckIn(date);
						if (!date.isBefore(checkOut, 'day')) setCheckOut(date.add(1, 'day'));
					}}
					disabledDate={(date) => date.isBefore(dayjs(), 'day')}
					format={formatDayBox}
					allowClear={false}
					variant="borderless"
					className="w-44"
				/>
				<span className="shrink-0 rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-500">
					{nights} đêm
				</span>
				<DatePicker
					value={checkOut}
					onChange={(date) => date && setCheckOut(date)}
					disabledDate={(date) => date.isBefore(checkIn.add(1, 'day'), 'day')}
					format={formatDayBox}
					allowClear={false}
					variant="borderless"
					className="w-44"
				/>
			</div>

			<div className="flex items-center px-4 py-3">
				<RoomGuestSelector value={roomGuest} onChange={setRoomGuest} />
			</div>

			<div className="flex items-center p-3">
				<button
					type="button"
					onClick={handleSearch}
					className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 font-medium text-white transition-colors hover:bg-orange-600 md:w-auto"
				>
					<SearchOutlined /> Tìm
				</button>
			</div>
		</div>
	);
}
