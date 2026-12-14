'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { ReservationDetails } from '@/components/booking/ReservationDetails';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Icon, type IconName } from '@/components/ui/Icon';
import { ROUTES } from '@/config/site';
import { getReservation } from '@/repository/reservationRepository';
import type { HomestayInfo } from '@/types/homestay';
import type { ReservationStatus } from '@/types/reservation';
import { downloadReservationIcs } from '@/utils/calendar';

const HEADLINES: Record<ReservationStatus, { icon: IconName; text: string }> = {
	confirmed: { icon: 'check', text: 'Đặt phòng thành công!' },
	pending_payment: { icon: 'clock', text: 'Đặt phòng đang chờ thanh toán' },
	checked_in: { icon: 'home', text: 'Chúc bạn có kỳ nghỉ thật vui!' },
	checked_out: { icon: 'check', text: 'Cảm ơn bạn đã lưu trú!' },
	cancelled: { icon: 'close', text: 'Đặt phòng đã huỷ' },
	no_show: { icon: 'close', text: 'Đặt phòng được ghi nhận là không đến' },
};

export function ReservationConfirmation({ code, info }: { code: string; info: HomestayInfo }) {
	const { data: reservation, isPending } = useQuery({
		queryKey: ['reservation', code],
		queryFn: async () => (await getReservation(code)) ?? null,
	});

	if (isPending) {
		return <div className="mx-auto my-24 size-10 animate-spin rounded-full border-2 border-line border-t-gold" />;
	}

	if (!reservation) {
		return (
			<section className="container-site flex flex-col items-center gap-5 py-24 text-center">
				<h1 className="font-serif text-3xl text-forest">Không tìm thấy đặt phòng</h1>
				<p>Mã {code} không tồn tại trên thiết bị này. Bạn có thể tra cứu bằng mã và email.</p>
				<ButtonLink href={ROUTES.manageBooking}>Tra cứu đặt phòng</ButtonLink>
			</section>
		);
	}

	const title = reservation.guest.title === 'mr' ? 'anh' : 'chị';
	const headline = HEADLINES[reservation.status];
	const nextSteps: { icon: IconName; title: string; description: string }[] = [
		{
			icon: 'clock',
			title: 'Nhận phòng',
			description: `Từ ${info.checkInTime} – vui lòng mang theo CCCD hoặc hộ chiếu.`,
		},
		reservation.addons.some((addon) => addon.id === 'airport-transfer')
			? { icon: 'car', title: 'Đưa đón sân bay', description: 'Tài xế sẽ liên hệ qua Zalo trước 24 giờ.' }
			: { icon: 'pin', title: 'Đường đến homestay', description: info.address },
		{ icon: 'phone', title: 'Hỗ trợ 24/7', description: `Gọi hoặc nhắn Zalo ${info.phone}.` },
	];

	return (
		<section className="container-site flex flex-col items-center gap-7 py-14 lg:py-16">
			<span className="flex size-24 items-center justify-center rounded-full bg-gold/12 text-gold">
				<Icon name={headline.icon} size={44} strokeWidth={2.2} />
			</span>
			<div className="flex flex-col items-center gap-3 text-center">
				<h1 className="font-serif text-4xl text-forest md:text-[44px]">{headline.text}</h1>
				{reservation.status === 'pending_payment' ? (
					<>
						<p className="max-w-[620px] text-[15px] leading-[1.7]">
							Phòng của {title} {reservation.guest.fullName} đang được giữ. Vui lòng hoàn tất thanh toán
							để xác nhận đặt phòng.
						</p>
						<ButtonLink href={ROUTES.payment(reservation.code)}>Thanh toán ngay</ButtonLink>
					</>
				) : (
					<p className="max-w-[620px] text-[15px] leading-[1.7]">
						Cảm ơn {title} {reservation.guest.fullName}. Thông tin đặt phòng đã được gửi tới{' '}
						<b className="text-ink">{reservation.guest.email}</b>.
						{reservation.status === 'confirmed' && ' Chúng tôi rất mong được đón tiếp bạn!'}
					</p>
				)}
			</div>
			<p className="flex flex-wrap items-center justify-center gap-4 bg-mist px-7 py-4">
				<span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Mã đặt phòng</span>
				<span className="font-serif text-2xl font-bold text-gold lining-nums">{reservation.code}</span>
			</p>

			<div className="w-full max-w-[880px]">
				<ReservationDetails
					reservation={reservation}
					checkInTime={info.checkInTime}
					checkOutTime={info.checkOutTime}
				/>
			</div>

			<ul className="grid w-full max-w-[880px] gap-5 md:grid-cols-3">
				{nextSteps.map((step) => (
					<li key={step.title} className="flex flex-col gap-2.5 bg-mist p-6">
						<Icon name={step.icon} size={26} className="text-gold" />
						<p className="text-[15px] font-bold text-ink">{step.title}</p>
						<p className="text-[13px] leading-[1.6] lining-nums">{step.description}</p>
					</li>
				))}
			</ul>

			<div className="no-print flex flex-wrap justify-center gap-3">
				<Button variant="outline-dark" onClick={() => window.print()}>
					<Icon name="printer" />
					In xác nhận
				</Button>
				<Button variant="outline-dark" onClick={() => downloadReservationIcs(reservation, info.address)}>
					<Icon name="calendar" />
					Thêm vào lịch
				</Button>
				<ButtonLink href="/">Về trang chủ</ButtonLink>
			</div>
			<p className="no-print text-center text-[13px] text-muted">
				Cần thay đổi hoặc huỷ đặt phòng? Truy cập{' '}
				<Link href={ROUTES.manageBooking} className="text-gold underline">
					Tra cứu đặt phòng
				</Link>{' '}
				với mã đặt phòng và email của bạn.
			</p>
		</section>
	);
}
