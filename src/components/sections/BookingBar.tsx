'use client';

import { DatePicker, Popover } from 'antd';
import dayjs, { type Dayjs } from 'dayjs';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent, type ReactNode } from 'react';
import { Counter } from '@/components/ui/Counter';
import { Icon, type IconName } from '@/components/ui/Icon';
import { buttonClass } from '@/components/ui/Button';
import { ROUTES } from '@/config/site';
import type { StaySearch } from '@/types/reservation';
import { cn } from '@/utils/cn';
import {
	DATE_FORMAT,
	MAX_ADULTS,
	MAX_CHILDREN,
	defaultStay,
	guestLabel,
	nightsBetween,
	stayToQuery,
} from '@/utils/stay';

function Field({
	label,
	icon,
	className,
	children,
}: {
	label: string;
	icon: IconName;
	className?: string;
	children: ReactNode;
}) {
	return (
		<div
			className={cn(
				'flex min-w-0 flex-col gap-1.5 border-b border-line px-5 py-4 lg:border-r lg:border-b-0 lg:px-6 lg:py-5',
				className,
			)}
		>
			<span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">{label}</span>
			<div className="flex min-w-0 items-center gap-2.5 text-[15px] font-medium text-ink">
				<Icon name={icon} size={18} className="shrink-0 text-gold" />
				{children}
			</div>
		</div>
	);
}

interface BookingBarProps {
	initial?: StaySearch;
	className?: string;
}

export function BookingBar({ initial, className }: BookingBarProps) {
	const router = useRouter();
	const [stay, setStay] = useState<StaySearch>(() => initial ?? defaultStay());
	const [promo, setPromo] = useState(initial?.promo ?? '');
	const [guestOpen, setGuestOpen] = useState(false);

	const nights = nightsBetween(stay.checkIn, stay.checkOut);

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

	function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const code = promo.trim().toUpperCase();
		router.push(`${ROUTES.booking}?${stayToQuery({ ...stay, promo: code || undefined })}`);
	}

	return (
		<form
			onSubmit={handleSubmit}
			aria-label="Tìm phòng trống"
			className={cn(
				'grid w-full bg-white text-left shadow-[0_10px_40px_rgba(0,0,0,0.14)] lg:grid-cols-[1.7fr_1.1fr_1fr_auto]',
				className,
			)}
		>
			<Field label={`Nhận phòng — Trả phòng · ${nights} đêm`} icon="calendar">
				<DatePicker.RangePicker
					value={[dayjs(stay.checkIn), dayjs(stay.checkOut)]}
					onChange={handleRangeChange}
					format="DD/MM/YYYY"
					allowClear={false}
					inputReadOnly
					variant="borderless"
					suffixIcon={null}
					placeholder={['Nhận phòng', 'Trả phòng']}
					disabledDate={(date) => date.isBefore(dayjs().startOf('day'))}
					className="w-full p-0! text-[15px]! font-medium"
				/>
			</Field>

			<Field label="Số khách" icon="users">
				<Popover
					open={guestOpen}
					onOpenChange={setGuestOpen}
					trigger="click"
					placement="bottom"
					content={
						<div className="w-72">
							<Counter
								label="Người lớn"
								hint="Từ 12 tuổi"
								value={stay.adults}
								min={1}
								max={MAX_ADULTS}
								onChange={(adults) => setStay((current) => ({ ...current, adults }))}
							/>
							<Counter
								label="Trẻ em"
								hint="Dưới 12 tuổi"
								value={stay.children}
								min={0}
								max={MAX_CHILDREN}
								onChange={(children) => setStay((current) => ({ ...current, children }))}
							/>
						</div>
					}
				>
					<button
						type="button"
						className="flex w-full items-center justify-between gap-2 truncate text-left"
						aria-haspopup="dialog"
						aria-expanded={guestOpen}
					>
						<span className="truncate">{guestLabel(stay.adults, stay.children)}</span>
						<Icon name="chevronDown" size={14} className="shrink-0 text-muted" />
					</button>
				</Popover>
			</Field>

			<Field label="Mã ưu đãi" icon="gift">
				<label htmlFor="booking-promo" className="sr-only">
					Mã ưu đãi
				</label>
				<input
					id="booking-promo"
					value={promo}
					onChange={(event) => setPromo(event.target.value)}
					placeholder="Nhập mã (nếu có)"
					maxLength={20}
					className="w-full min-w-0 bg-transparent uppercase placeholder:normal-case placeholder:text-muted focus:outline-none"
				/>
			</Field>

			<button type="submit" className={cn(buttonClass(), 'h-full min-h-14')}>
				Kiểm tra phòng trống
			</button>
		</form>
	);
}
