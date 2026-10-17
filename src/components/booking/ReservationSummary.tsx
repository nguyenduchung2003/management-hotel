import type { ReactNode } from 'react';
import { Photo } from '@/components/ui/Photo';
import type { BookingQuote } from '@/types/reservation';
import { formatVND } from '@/utils/money';
import { formatStayDate, guestLabel } from '@/utils/stay';

interface ReservationSummaryProps {
	roomName: string;
	roomImage: string;
	ratePlanName: string;
	ratePlanNote: string;
	checkIn: string;
	checkOut: string;
	checkInTime: string;
	checkOutTime: string;
	adults: number;
	childCount: number;
	quote: BookingQuote;
	footer?: ReactNode;
}

export function ReservationSummary(props: ReservationSummaryProps) {
	const { quote } = props;

	return (
		<aside className="flex flex-col gap-4.5 border border-line bg-white p-6 shadow-[0_6px_24px_rgba(0,0,0,0.06)] md:p-7 lg:sticky lg:top-28">
			<h2 className="font-serif text-2xl text-forest">Đặt phòng của bạn</h2>
			<div className="flex items-center gap-3.5">
				<div className="relative h-[76px] w-24 shrink-0 bg-forest">
					<Photo src={props.roomImage} alt={props.roomName} sizes="96px" />
				</div>
				<div className="flex flex-col gap-1">
					<p className="text-[15px] font-bold text-ink">{props.roomName}</p>
					<p className="text-xs text-muted">
						{props.ratePlanName} · {props.ratePlanNote}
					</p>
					<p className="text-xs text-muted">1 phòng · {guestLabel(props.adults, props.childCount)}</p>
				</div>
			</div>
			<hr className="border-line" />
			<dl className="grid grid-cols-2 gap-4 lining-nums">
				<div className="flex flex-col gap-1">
					<dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Nhận phòng</dt>
					<dd className="text-sm font-bold text-ink">{formatStayDate(props.checkIn)}</dd>
					<dd className="text-xs text-muted">từ {props.checkInTime}</dd>
				</div>
				<div className="flex flex-col gap-1">
					<dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Trả phòng</dt>
					<dd className="text-sm font-bold text-ink">{formatStayDate(props.checkOut)}</dd>
					<dd className="text-xs text-muted">trước {props.checkOutTime}</dd>
				</div>
			</dl>
			<hr className="border-line" />
			<div className="flex flex-col gap-2.5 text-sm lining-nums">
				{quote.lines.map((line) => (
					<p key={line.label} className="flex justify-between gap-4">
						<span>{line.label}</span>
						<span className={line.amount < 0 ? 'font-medium text-success' : 'font-medium text-ink'}>
							{formatVND(line.amount)}
						</span>
					</p>
				))}
				<p className="flex justify-between gap-4">
					<span>Thuế & phí</span>
					<span className="font-medium text-ink">Đã bao gồm</span>
				</p>
			</div>
			<hr className="border-line" />
			<p className="flex items-center justify-between">
				<span className="text-[15px] font-bold text-ink">Tổng cộng</span>
				<span className="font-serif text-2xl font-bold text-gold lining-nums">{formatVND(quote.total)}</span>
			</p>
			{props.footer}
		</aside>
	);
}
