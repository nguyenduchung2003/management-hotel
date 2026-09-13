'use client';

import { Suspense, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Alert, Button, Checkbox, Form, Input, Radio, Spin } from 'antd';
import Link from 'next/link';
import { getPropertyById } from '@/repository/propertyRepository';
import { createBooking } from '@/repository/bookingRepository';
import { useAuth } from '@/hooks/useAuth';
import { getOrCreateGuestId } from '@/utils/guestId';
import { BookingSummaryCard } from '@/components/organisms/BookingSummaryCard';
import { calcNights } from '@/utils/format';
import type { Gender } from '@/types/booking';

interface BookingFormValues {
	gender: Gender;
	fullName: string;
	phone: string;
	email: string;
	note?: string;
	wantInvoice?: boolean;
	invoiceCompanyName?: string;
	invoiceTaxCode?: string;
	invoiceAddress?: string;
}

function NewBookingContent() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const { user } = useAuth();
	const [form] = Form.useForm<BookingFormValues>();
	const wantInvoice = Form.useWatch('wantInvoice', form);

	const propertyId = searchParams.get('propertyId') ?? '';
	const roomTypeId = searchParams.get('roomTypeId') ?? '';
	const checkIn = searchParams.get('checkIn') ?? '';
	const checkOut = searchParams.get('checkOut') ?? '';
	const rooms = Number(searchParams.get('rooms') ?? 1);
	const guests = Number(searchParams.get('guests') ?? 1);

	const { data: property, isLoading } = useQuery({
		queryKey: ['property', propertyId],
		queryFn: () => getPropertyById(propertyId),
		enabled: Boolean(propertyId),
	});

	const roomType = useMemo(
		() => property?.roomTypes.find((room) => room.id === roomTypeId),
		[property, roomTypeId],
	);

	const nights = checkIn && checkOut ? calcNights(checkIn, checkOut) : 0;

	const { mutate, isPending, error } = useMutation({
		mutationFn: createBooking,
		onSuccess: (booking) => {
			router.push(`/booking/success/${booking.code}`);
		},
	});

	function handleSubmit(values: BookingFormValues) {
		if (!property || !roomType) return;

		mutate({
			userId: user?.id ?? getOrCreateGuestId(),
			propertyId: property.id,
			roomTypeId: roomType.id,
			checkIn,
			checkOut,
			rooms,
			guests,
			guestInfo: {
				gender: values.gender,
				fullName: values.fullName,
				phone: values.phone,
				email: values.email,
				note: values.note,
				invoice: values.wantInvoice
					? {
							companyName: values.invoiceCompanyName ?? '',
							taxCode: values.invoiceTaxCode ?? '',
							address: values.invoiceAddress ?? '',
						}
					: undefined,
			},
		});
	}

	if (isLoading) {
		return (
			<div className="flex justify-center py-24">
				<Spin size="large" />
			</div>
		);
	}

	if (!property || !roomType) {
		return (
			<div className="mx-auto max-w-2xl px-4 py-16 text-center">
				<Alert
					type="error"
					title="Không tìm thấy thông tin đặt phòng"
					description="Vui lòng quay lại trang chỗ ở và chọn phòng lại."
					showIcon
				/>
				<Link href="/search" className="mt-4 inline-block text-rose-600 hover:underline">
					Quay lại tìm kiếm
				</Link>
			</div>
		);
	}

	return (
		<div className="mx-auto max-w-4xl px-4 py-8">
			<h1 className="text-2xl font-bold text-gray-900">Xác nhận đặt phòng</h1>
			{!user && (
				<p className="mt-1 text-sm text-gray-500">
					Bạn đang đặt phòng với tư cách khách vãng lai — chỉ cần điền đầy đủ thông tin
					bên dưới, không cần đăng nhập.{' '}
					<Link href="/login" className="text-rose-600 hover:underline">
						Đăng nhập
					</Link>{' '}
					nếu muốn lưu lại lịch sử đặt phòng.
				</p>
			)}

			<div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
				<Form<BookingFormValues>
					form={form}
					layout="vertical"
					initialValues={{
						gender: 'male',
						fullName: user?.fullName,
						phone: user?.phone,
						email: user?.email,
						wantInvoice: false,
					}}
					onFinish={handleSubmit}
				>
					<h2 className="mb-3 text-lg font-semibold text-gray-900">
						Thông tin khách lưu trú chính
					</h2>

					<Form.Item
						name="gender"
						label="Giới tính"
						rules={[{ required: true, message: 'Vui lòng chọn giới tính' }]}
					>
						<Radio.Group>
							<Radio value="male">Quý ông</Radio>
							<Radio value="female">Quý bà</Radio>
						</Radio.Group>
					</Form.Item>

					<Form.Item
						name="fullName"
						label="Họ và tên"
						rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}
					>
						<Input placeholder="Họ và tên khách lưu trú" />
					</Form.Item>

					<Form.Item
						name="phone"
						label="Số điện thoại"
						rules={[{ required: true, message: 'Vui lòng nhập số điện thoại' }]}
					>
						<Input placeholder="Số điện thoại liên hệ" />
					</Form.Item>

					<Form.Item
						name="email"
						label="Email"
						rules={[
							{ required: true, message: 'Vui lòng nhập email' },
							{ type: 'email', message: 'Email không hợp lệ' },
						]}
					>
						<Input placeholder="Email nhận xác nhận đặt phòng" />
					</Form.Item>

					<Form.Item name="note" label="Ghi chú đặc biệt (nếu có)">
						<Input.TextArea
							rows={3}
							placeholder="Phòng không hút thuốc, giường đôi/đơn, gần thang máy, tầng cao..."
						/>
					</Form.Item>

					<Form.Item name="wantInvoice" valuePropName="checked">
						<Checkbox>Thông tin xuất hoá đơn</Checkbox>
					</Form.Item>

					{wantInvoice && (
						<>
							<Form.Item
								name="invoiceCompanyName"
								label="Tên công ty"
								rules={[{ required: true, message: 'Vui lòng nhập tên công ty' }]}
							>
								<Input placeholder="Công ty TNHH ABC" />
							</Form.Item>
							<Form.Item
								name="invoiceTaxCode"
								label="Mã số thuế"
								rules={[{ required: true, message: 'Vui lòng nhập mã số thuế' }]}
							>
								<Input placeholder="0123456789" />
							</Form.Item>
							<Form.Item
								name="invoiceAddress"
								label="Địa chỉ nhận hoá đơn"
								rules={[{ required: true, message: 'Vui lòng nhập địa chỉ' }]}
							>
								<Input placeholder="Địa chỉ công ty" />
							</Form.Item>
						</>
					)}

					{error && (
						<Alert
							type="error"
							title={error instanceof Error ? error.message : 'Đặt phòng thất bại'}
							className="mb-4"
							showIcon
						/>
					)}

					<Button type="primary" htmlType="submit" size="large" loading={isPending} block>
						Xác nhận đặt phòng
					</Button>
				</Form>

				<div>
					<h2 className="mb-3 text-lg font-semibold text-gray-900">Chi tiết đơn</h2>
					<BookingSummaryCard
						image={property.images[0]}
						propertyName={property.name}
						roomTypeName={roomType.name}
						checkIn={checkIn}
						checkOut={checkOut}
						nights={nights}
						rooms={rooms}
						guests={guests}
						pricePerNight={roomType.pricePerNight}
						totalPrice={roomType.pricePerNight * nights * rooms}
					/>
				</div>
			</div>
		</div>
	);
}

export default function NewBookingPage() {
	return (
		<Suspense
			fallback={
				<div className="flex justify-center py-24">
					<Spin size="large" />
				</div>
			}
		>
			<NewBookingContent />
		</Suspense>
	);
}
