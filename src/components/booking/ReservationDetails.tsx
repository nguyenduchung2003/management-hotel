import Link from 'next/link';
import { Photo } from '@/components/ui/Photo';
import { ROUTES } from '@/config/site';
import type { Reservation } from '@/types/reservation';
import { cn } from '@/utils/cn';
import { formatVND } from '@/utils/money';
import { PAYMENT_METHOD_LABELS, STATUS_LABELS } from '@/utils/reservationLabels';
import { formatStayDate, guestLabel } from '@/utils/stay';

export function StatusBadge({ reservation }: { reservation: Reservation }) {
	const status = STATUS_LABELS[reservation.status];
	return (
		<span className={cn('inline-flex px-2.5 py-1 text-xs font-semibold', status.className)}>
			{status.label}
		</span>
	);
}

export function ReservationDetails({
	reservation,
	checkInTime,
	checkOutTime,
}: {
	reservation: Reservation;
	checkInTime: string;
	checkOutTime: string;
}) {
	const paymentLabel =
		reservation.paymentMethod === 'pay_at_property'
			? 'Thanh toán tại homestay khi nhận phòng'
			: `${PAYMENT_METHOD_LABELS[reservation.paymentMethod]} · ${reservation.paymentStatus === 'paid' ? 'Đã thanh toán' : 'Chưa thanh toán'}`;

	const rows: [string, string][] = [
		['Phòng', `${reservation.roomName} · ${reservation.ratePlanName}`],
		['Nhận phòng', `${formatStayDate(reservation.checkIn)} – từ ${checkInTime}`],
		['Trả phòng', `${formatStayDate(reservation.checkOut)} – trước ${checkOutTime}`],
		['Số khách', guestLabel(reservation.adults, reservation.children)],
		['Dịch vụ thêm', reservation.addons.map((addon) => addon.name).join(', ') || 'Không'],
		['Thanh toán', paymentLabel],
		[
			'Huỷ miễn phí',
			reservation.freeCancelUntil
				? `Đến hết ${formatStayDate(reservation.freeCancelUntil)}`
				: 'Không hoàn huỷ',
		],
	];

	return (
		<div className="grid w-full border border-line bg-white md:grid-cols-[300px_1fr]">
			<Link href={ROUTES.room(reservation.roomSlug)} className="relative min-h-[220px] bg-forest">
				<Photo src={reservation.roomImage} alt={reservation.roomName} sizes="(min-width: 768px) 300px, 100vw" />
			</Link>
			<div className="flex flex-col gap-4 p-6 md:p-8">
				<div className="flex flex-wrap items-center justify-between gap-3">
					<h2 className="font-serif text-2xl text-forest">Chi tiết đặt phòng</h2>
					<StatusBadge reservation={reservation} />
				</div>
				<dl className="flex flex-col gap-2.5 text-sm lining-nums">
					{rows.map(([term, value]) => (
						<div key={term} className="grid gap-1 sm:grid-cols-[130px_1fr] sm:gap-4">
							<dt className="text-muted">{term}</dt>
							<dd className="font-medium text-ink">{value}</dd>
						</div>
					))}
				</dl>
				<hr className="border-line" />
				<div className="flex flex-col gap-2 text-sm lining-nums">
					{reservation.quote.lines.map((line) => (
						<p key={line.label} className="flex justify-between gap-4">
							<span>{line.label}</span>
							<span className={line.amount < 0 ? 'text-success' : 'text-ink'}>{formatVND(line.amount)}</span>
						</p>
					))}
				</div>
				<p className="flex items-center justify-between border-t border-line pt-3">
					<span className="text-[15px] font-bold text-ink">Tổng cộng</span>
					<span className="font-serif text-2xl font-bold text-gold lining-nums">
						{formatVND(reservation.quote.total)}
					</span>
				</p>
			</div>
		</div>
	);
}
