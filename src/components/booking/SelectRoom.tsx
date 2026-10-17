'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { RoomMeta } from '@/components/sections/RoomCard';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';
import { ROUTES } from '@/config/site';
import { searchAvailability } from '@/repository/reservationRepository';
import type { HomestayInfo } from '@/types/homestay';
import type { RoomAvailability, StaySearch } from '@/types/reservation';
import { formatVND } from '@/utils/money';
import { formatStayDate, guestLabel, nightsBetween, stayToQuery } from '@/utils/stay';

const DIRECT_PERKS = [
	'Giá tốt nhất so với các kênh OTA',
	'Tặng đồ uống chào mừng',
	'Giảm 20% ăn uống & spa',
	'Nhận phòng sớm miễn phí (tuỳ tình trạng)',
];

function RoomRateCard({ availability, stay }: { availability: RoomAvailability; stay: StaySearch }) {
	const { room, rates, availableUnits } = availability;

	return (
		<article className="border border-line bg-white">
			<div className="flex flex-col gap-5 p-5 sm:flex-row sm:p-6">
				<div className="relative aspect-[240/170] w-full shrink-0 bg-forest sm:w-60">
					<Photo src={room.images[0]} alt={room.name} sizes="(min-width: 640px) 240px, 100vw" />
				</div>
				<div className="flex flex-col gap-2.5">
					<h2 className="font-serif text-[26px] leading-tight text-forest">{room.name}</h2>
					<RoomMeta room={room} />
					<p className="text-[13px] leading-[1.6] text-muted">{room.summary}</p>
					<Link
						href={ROUTES.room(room.slug)}
						className="flex w-fit items-center gap-1.5 text-xs font-bold text-gold hover:underline"
					>
						Xem chi tiết phòng
						<Icon name="arrowRight" size={14} />
					</Link>
					{availableUnits <= 2 && (
						<p className="w-fit bg-danger/10 px-2.5 py-1 text-xs font-semibold text-danger lining-nums">
							Chỉ còn {availableUnits} phòng!
						</p>
					)}
				</div>
			</div>
			{rates.map((rate) => (
				<div
					key={rate.ratePlan.id}
					className="flex flex-col gap-4 border-t border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
				>
					<div className="flex flex-col gap-1.5">
						<p className="text-[15px] font-bold text-ink">{rate.ratePlan.name}</p>
						<p
							className={
								rate.ratePlan.refundable
									? 'flex items-center gap-1.5 text-[13px] text-success'
									: 'flex items-center gap-1.5 text-[13px] text-muted'
							}
						>
							<Icon name={rate.ratePlan.refundable ? 'check' : 'info'} size={14} strokeWidth={2} />
							{rate.ratePlan.description}
						</p>
					</div>
					<div className="flex items-center justify-between gap-5 sm:justify-end">
						<div className="flex flex-col items-start sm:items-end lining-nums">
							<span className="text-xs text-muted line-through">{formatVND(rate.listPrice)}</span>
							<span className="font-serif text-[22px] font-bold text-gold">
								{formatVND(rate.pricePerNight)}
							</span>
							<span className="text-[11px] text-muted">/ đêm · đã gồm thuế phí</span>
						</div>
						<ButtonLink
							size="sm"
							href={`${ROUTES.bookingDetails}?${stayToQuery(stay, { room: room.slug, rate: rate.ratePlan.id })}`}
						>
							Chọn
						</ButtonLink>
					</div>
				</div>
			))}
		</article>
	);
}

function unavailableReason(availability: RoomAvailability): string {
	if (!availability.fitsGuests) {
		const { maxAdults, maxChildren } = availability.room;
		return `Tối đa ${maxAdults} người lớn${maxChildren ? ` + ${maxChildren} trẻ em` : ''}`;
	}
	return 'Hết phòng trong thời gian đã chọn';
}

export function SelectRoom({ stay, info }: { stay: StaySearch; info: HomestayInfo }) {
	const nights = nightsBetween(stay.checkIn, stay.checkOut);
	const { data, isPending, isError, refetch } = useQuery({
		queryKey: ['availability', stay],
		queryFn: () => searchAvailability(stay),
	});

	const bookable = data?.filter((item) => item.fitsGuests && item.availableUnits > 0) ?? [];
	const unavailable = data?.filter((item) => !item.fitsGuests || item.availableUnits === 0) ?? [];

	return (
		<section className="container-site grid gap-8 py-12 lg:grid-cols-[1fr_380px]">
			<div className="flex flex-col gap-6">
				<header className="flex flex-col gap-1.5">
					<h1 className="font-serif text-[30px] text-forest" aria-live="polite">
						{isPending ? 'Đang tìm phòng trống…' : `${bookable.length} hạng phòng còn trống`}
					</h1>
					<p className="text-sm text-muted lining-nums">
						{formatStayDate(stay.checkIn)} – {formatStayDate(stay.checkOut)} · {nights} đêm ·{' '}
						{guestLabel(stay.adults, stay.children)}
					</p>
				</header>

				{isPending &&
					[0, 1, 2].map((key) => (
						<div key={key} className="h-[300px] animate-pulse border border-line bg-mist" />
					))}

				{isError && (
					<div className="flex flex-col items-start gap-3 border border-danger/30 bg-danger/5 p-6">
						<p className="text-danger">Không tải được danh sách phòng. Vui lòng thử lại.</p>
						<Button size="sm" variant="outline-dark" onClick={() => refetch()}>
							Thử lại
						</Button>
					</div>
				)}

				{data && bookable.length === 0 && (
					<div className="flex flex-col items-start gap-3 border border-line bg-white p-6">
						<p className="text-[15px] font-semibold text-ink">
							Rất tiếc, không còn phòng phù hợp với lựa chọn của bạn.
						</p>
						<p className="text-sm">
							Hãy thử đổi ngày hoặc số khách, hoặc liên hệ{' '}
							<a href={info.phoneHref} className="font-semibold text-gold lining-nums">
								{info.phone}
							</a>{' '}
							để được hỗ trợ.
						</p>
					</div>
				)}

				{bookable.map((item) => (
					<RoomRateCard key={item.room.id} availability={item} stay={stay} />
				))}

				{unavailable.length > 0 && (
					<div className="flex flex-col gap-3">
						<h2 className="text-sm font-bold uppercase tracking-[0.08em] text-muted">
							Không phù hợp với lựa chọn hiện tại
						</h2>
						{unavailable.map((item) => (
							<div
								key={item.room.id}
								className="flex items-center justify-between gap-4 border border-dashed border-line px-5 py-4 text-sm"
							>
								<span className="font-semibold text-ink">{item.room.name}</span>
								<span className="text-muted">{unavailableReason(item)}</span>
							</div>
						))}
					</div>
				)}
			</div>

			<aside className="flex flex-col gap-5 self-start lg:sticky lg:top-28">
				<div className="flex flex-col gap-4 border border-line bg-white p-6">
					<h2 className="font-serif text-[22px] text-forest">Thông tin lưu trú</h2>
					<dl className="grid grid-cols-2 gap-4 text-sm lining-nums">
						<div>
							<dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Nhận phòng</dt>
							<dd className="font-bold text-ink">{formatStayDate(stay.checkIn)}</dd>
							<dd className="text-xs text-muted">từ {info.checkInTime}</dd>
						</div>
						<div>
							<dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Trả phòng</dt>
							<dd className="font-bold text-ink">{formatStayDate(stay.checkOut)}</dd>
							<dd className="text-xs text-muted">trước {info.checkOutTime}</dd>
						</div>
					</dl>
					<p className="text-sm lining-nums">
						{nights} đêm · {guestLabel(stay.adults, stay.children)}
					</p>
					{stay.promo && (
						<p className="bg-mist px-3 py-2 text-xs">
							Mã <b className="text-gold">{stay.promo}</b> sẽ được áp dụng ở bước tiếp theo.
						</p>
					)}
				</div>
				<div className="flex flex-col gap-3 bg-forest p-6 text-white">
					<p className="eyebrow">Đặt trực tiếp</p>
					<ul className="flex flex-col gap-2.5 text-sm">
						{DIRECT_PERKS.map((perk) => (
							<li key={perk} className="flex items-start gap-2.5">
								<Icon name="check" className="mt-0.5 shrink-0 text-gold" />
								{perk}
							</li>
						))}
					</ul>
				</div>
				<div className="flex flex-col gap-2 border border-line p-6 text-sm">
					<p className="font-bold text-ink">Cần hỗ trợ đặt phòng?</p>
					<a href={info.phoneHref} className="flex items-center gap-2 hover:text-gold">
						<Icon name="phone" className="text-gold" />
						<span className="lining-nums">{info.phone}</span>
					</a>
					<a href={info.zaloHref} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-gold">
						<Icon name="chat" className="text-gold" />
						Chat Zalo
					</a>
				</div>
			</aside>
		</section>
	);
}
