'use client';

import { DatePicker } from 'antd';
import dayjs, { type Dayjs } from 'dayjs';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Counter } from '@/components/ui/Counter';
import { Icon } from '@/components/ui/Icon';
import { ROUTES } from '@/config/site';
import type { RatePlan, Room } from '@/types/homestay';
import type { StaySearch } from '@/types/reservation';
import { cn } from '@/utils/cn';
import { formatVND } from '@/utils/money';
import { calculateQuote, rateOptionFor } from '@/utils/pricing';
import { DATE_FORMAT, defaultStay, nightsBetween, stayToQuery } from '@/utils/stay';

interface RoomBookingWidgetProps {
	room: Room;
	ratePlans: RatePlan[];
}

export function RoomBookingWidget({ room, ratePlans }: RoomBookingWidgetProps) {
	const router = useRouter();
	const [stay, setStay] = useState<StaySearch>(() => ({
		...defaultStay(),
		adults: Math.min(2, room.maxAdults),
	}));
	const [ratePlanId, setRatePlanId] = useState(ratePlans[0]?.id ?? '');

	const nights = nightsBetween(stay.checkIn, stay.checkOut);
	const ratePlan = ratePlans.find((plan) => plan.id === ratePlanId) ?? ratePlans[0];
	const option = rateOptionFor(room, ratePlan);
	const quote = calculateQuote({ pricePerNight: option.pricePerNight, nights, addons: [] });
	const overCapacity = stay.adults + stay.children > room.maxAdults + room.maxChildren;

	function handleRangeChange(values: [Dayjs | null, Dayjs | null] | null) {
		const [start, end] = values ?? [];
		if (!start || !end) return;
		const checkOut = end.isAfter(start, 'day') ? end : start.add(1, 'day');
		setStay((current) => ({
			...current,
			checkIn: start.format(DATE_FORMAT),
			checkOut: checkOut.format(DATE_FORMAT),
		}));
	}

	function handleBook() {
		router.push(`${ROUTES.bookingDetails}?${stayToQuery(stay, { room: room.slug, rate: ratePlan.id })}`);
	}

	return (
		<aside
			id="dat-phong"
			className="flex scroll-mt-32 flex-col gap-5 border border-line bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.08)] md:p-8 lg:sticky lg:top-28"
		>
			<p className="flex items-baseline gap-1.5">
				<span className="text-[13px] text-muted">Từ</span>
				<span className="font-serif text-[32px] font-bold text-gold lining-nums">
					{formatVND(option.pricePerNight)}
				</span>
				<span className="text-[13px] text-muted">/ đêm</span>
			</p>
			<p className="flex items-center gap-2 bg-success/10 px-3 py-2 text-xs font-semibold text-success">
				<Icon name="shield" />
				Giá tốt nhất khi đặt trực tiếp
			</p>

			<div className="flex flex-col gap-2">
				<span className="text-xs font-semibold text-ink">Nhận phòng — Trả phòng</span>
				<DatePicker.RangePicker
					value={[dayjs(stay.checkIn), dayjs(stay.checkOut)]}
					onChange={handleRangeChange}
					format="DD/MM/YYYY"
					allowClear={false}
					inputReadOnly
					disabledDate={(date) => date.isBefore(dayjs().startOf('day'))}
					className="w-full"
				/>
			</div>

			<div className="border-y border-line py-2">
				<Counter
					label="Người lớn"
					value={stay.adults}
					min={1}
					max={room.maxAdults}
					onChange={(adults) => setStay((current) => ({ ...current, adults }))}
				/>
				<Counter
					label="Trẻ em"
					hint="Dưới 12 tuổi"
					value={stay.children}
					min={0}
					max={room.maxChildren}
					onChange={(children) => setStay((current) => ({ ...current, children }))}
				/>
			</div>

			<fieldset className="flex flex-col gap-2">
				<legend className="mb-2 text-xs font-semibold text-ink">Chọn gói giá</legend>
				{ratePlans.map((plan) => {
					const price = rateOptionFor(room, plan).pricePerNight;
					const active = plan.id === ratePlan.id;
					return (
						<label
							key={plan.id}
							className={cn(
								'flex cursor-pointer items-center justify-between gap-3 border px-4 py-3 transition-colors',
								active ? 'border-gold bg-gold/6' : 'border-line hover:border-gold/60',
							)}
						>
							<span className="flex items-center gap-3">
								<input
									type="radio"
									name="rate-plan"
									value={plan.id}
									checked={active}
									onChange={() => setRatePlanId(plan.id)}
									className="accent-gold"
								/>
								<span className="flex flex-col">
									<span className="text-sm font-semibold text-ink">{plan.name}</span>
									<span className="text-xs text-muted">{plan.description}</span>
								</span>
							</span>
							<span className="font-semibold text-ink lining-nums">{formatVND(price)}</span>
						</label>
					);
				})}
			</fieldset>

			<div className="flex flex-col gap-2 text-sm lining-nums">
				{quote.lines.map((line) => (
					<p key={line.label} className="flex justify-between">
						<span>{line.label}</span>
						<span className="font-medium text-ink">{formatVND(line.amount)}</span>
					</p>
				))}
				<p className="flex justify-between">
					<span>Thuế & phí dịch vụ</span>
					<span className="font-medium text-ink">Đã bao gồm</span>
				</p>
				<p className="mt-2 flex items-center justify-between border-t border-line pt-3">
					<span className="text-[15px] font-bold text-ink">Tổng cộng</span>
					<span className="font-serif text-2xl font-bold text-gold">{formatVND(quote.total)}</span>
				</p>
			</div>

			{overCapacity && (
				<p className="text-xs text-danger">Số khách vượt quá sức chứa của phòng.</p>
			)}
			<Button block onClick={handleBook} disabled={overCapacity}>
				Đặt phòng ngay
			</Button>
			<p className="text-center text-xs text-muted">Bạn chưa bị trừ tiền ở bước này</p>
		</aside>
	);
}
