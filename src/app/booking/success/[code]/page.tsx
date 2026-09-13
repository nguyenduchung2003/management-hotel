'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { Button, Result, Spin } from 'antd';
import { getBookingByCode } from '@/repository/bookingRepository';
import { BookingSummaryCard } from '@/components/organisms/BookingSummaryCard';

export default function BookingSuccessPage() {
	const { code } = useParams<{ code: string }>();

	const { data: booking, isLoading } = useQuery({
		queryKey: ['booking', code],
		queryFn: () => getBookingByCode(code),
		enabled: Boolean(code),
	});

	if (isLoading) {
		return (
			<div className="flex justify-center py-24">
				<Spin size="large" />
			</div>
		);
	}

	if (!booking) {
		return (
			<Result
				status="404"
				title="Không tìm thấy đơn đặt phòng"
				extra={
					<Link href="/">
						<Button type="primary">Về trang chủ</Button>
					</Link>
				}
			/>
		);
	}

	return (
		<div className="mx-auto max-w-2xl px-4 py-8">
			<Result
				status="success"
				title="Đặt phòng thành công!"
				subTitle={`Mã đặt phòng của bạn là ${booking.code}. Thông tin xác nhận đã được lưu trong mục "Đặt chỗ của tôi".`}
			/>

			<BookingSummaryCard
				image={booking.propertyImage}
				propertyName={booking.propertyName}
				roomTypeName={booking.roomTypeName}
				checkIn={booking.checkIn}
				checkOut={booking.checkOut}
				nights={booking.nights}
				rooms={booking.rooms}
				guests={booking.guests}
				pricePerNight={booking.pricePerNight}
				totalPrice={booking.totalPrice}
				code={booking.code}
				status={booking.status}
				guestInfo={booking.guestInfo}
			/>

			<div className="mt-6 flex justify-center gap-3">
				<Link href="/account/bookings">
					<Button type="primary">Xem đặt chỗ của tôi</Button>
				</Link>
				<Link href="/">
					<Button>Về trang chủ</Button>
				</Link>
			</div>
		</div>
	);
}
