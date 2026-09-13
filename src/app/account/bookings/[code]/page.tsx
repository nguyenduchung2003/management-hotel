'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { Button, Result, Spin } from 'antd';
import { LeftOutlined } from '@ant-design/icons';
import { getBookingByCode } from '@/repository/bookingRepository';
import { BookingSummaryCard } from '@/components/organisms/BookingSummaryCard';

export default function BookingDetailPage() {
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
					<Link href="/account/bookings">
						<Button type="primary">Về danh sách đặt chỗ</Button>
					</Link>
				}
			/>
		);
	}

	return (
		<div className="mx-auto max-w-2xl px-4 py-8">
			<Link
				href="/account/bookings"
				className="inline-flex items-center gap-1 text-sm text-gray-600 hover:text-rose-600"
			>
				<LeftOutlined /> Đặt chỗ của tôi
			</Link>

			<h1 className="mt-3 text-2xl font-bold text-gray-900">Chi tiết đặt phòng</h1>

			<div className="mt-5">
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
			</div>

			<Link
				href={`/property/${booking.propertySlug}`}
				className="mt-4 inline-block text-sm text-rose-600 hover:underline"
			>
				Xem lại chỗ ở này
			</Link>
		</div>
	);
}
