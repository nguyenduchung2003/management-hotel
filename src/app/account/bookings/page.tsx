'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useQueryClient, useMutation, useQuery } from '@tanstack/react-query';
import { Button, Popconfirm, Spin } from 'antd';
import { useAuth } from '@/hooks/useAuth';
import { cancelBooking, getBookingsByUser } from '@/repository/bookingRepository';
import { StatusBadge } from '@/components/atoms/StatusBadge';
import { PriceTag } from '@/components/atoms/PriceTag';
import { formatDate } from '@/utils/format';

export default function MyBookingsPage() {
	const { user, hydrated } = useAuth();
	const queryClient = useQueryClient();

	const { data: bookings, isLoading } = useQuery({
		queryKey: ['bookings', user?.id],
		queryFn: () => getBookingsByUser(user!.id),
		enabled: Boolean(user),
	});

	const { mutate: cancel, isPending: isCancelling } = useMutation({
		mutationFn: cancelBooking,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['bookings', user?.id] });
		},
	});

	if (!hydrated || (user && isLoading)) {
		return (
			<div className="flex justify-center py-24">
				<Spin size="large" />
			</div>
		);
	}

	if (!user) {
		return (
			<div className="mx-auto max-w-lg px-4 py-16 text-center">
				<p className="text-gray-700">Vui lòng đăng nhập để xem đặt chỗ của bạn.</p>
				<Link href="/login?redirect=/account/bookings">
					<Button type="primary" className="mt-4">
						Đăng nhập
					</Button>
				</Link>
			</div>
		);
	}

	return (
		<div className="mx-auto max-w-4xl px-4 py-8">
			<h1 className="text-2xl font-bold text-gray-900">Đặt chỗ của tôi</h1>

			{!bookings || bookings.length === 0 ? (
				<p className="mt-6 text-gray-500">Bạn chưa có đơn đặt phòng nào.</p>
			) : (
				<div className="mt-6 flex flex-col gap-4">
					{bookings.map((booking) => (
						<div
							key={booking.code}
							className="flex flex-col gap-4 rounded-xl border border-gray-100 p-4 sm:flex-row"
						>
							<div className="relative h-32 w-full shrink-0 overflow-hidden rounded-lg sm:w-44">
								<Image
									src={booking.propertyImage}
									alt={booking.propertyName}
									fill
									unoptimized
									className="object-cover"
								/>
							</div>

							<div className="flex flex-1 flex-col justify-between gap-2">
								<div>
									<div className="flex items-center justify-between gap-2">
										<Link
											href={`/account/bookings/${booking.code}`}
											className="font-semibold text-gray-900 hover:underline"
										>
											{booking.propertyName}
										</Link>
										<StatusBadge status={booking.status} />
									</div>
									<p className="text-sm text-gray-600">{booking.roomTypeName}</p>
									<p className="mt-1 text-xs text-gray-500">
										{formatDate(booking.checkIn)} —{' '}
										{formatDate(booking.checkOut)} · {booking.guests} khách
									</p>
									<p className="text-xs font-mono text-gray-400">
										Mã: {booking.code}
									</p>
								</div>

								<div className="flex items-center justify-between">
									<PriceTag amount={booking.totalPrice} />
									{(booking.status === 'pending' ||
										booking.status === 'confirmed') && (
										<Popconfirm
											title="Huỷ đặt phòng này?"
											okText="Huỷ đặt phòng"
											cancelText="Không"
											onConfirm={() => cancel(booking.code)}
										>
											<Button danger size="small" loading={isCancelling}>
												Huỷ đặt phòng
											</Button>
										</Popconfirm>
									)}
								</div>
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
}
