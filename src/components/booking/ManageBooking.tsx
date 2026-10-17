'use client';

import { useMutation } from '@tanstack/react-query';
import { App, Form, Input } from 'antd';
import { useState } from 'react';
import { ReservationDetails } from '@/components/booking/ReservationDetails';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { canCancel, cancelReservation, findReservation } from '@/repository/reservationRepository';
import type { HomestayInfo } from '@/types/homestay';
import type { Reservation } from '@/types/reservation';
import { formatStayDate } from '@/utils/stay';

interface LookupValues {
	code: string;
	email: string;
}

export function ManageBooking({ info }: { info: HomestayInfo }) {
	const { message, modal } = App.useApp();
	const [reservation, setReservation] = useState<Reservation | null>(null);
	const [email, setEmail] = useState('');

	const lookup = useMutation({
		mutationFn: (values: LookupValues) => findReservation(values.code, values.email),
		onSuccess: (result, values) => {
			setReservation(result);
			setEmail(values.email);
		},
		onError: (error) => {
			setReservation(null);
			message.error(error.message);
		},
	});

	const cancel = useMutation({
		mutationFn: (code: string) => cancelReservation(code, email),
		onSuccess: (result) => {
			setReservation(result);
			message.success('Đã huỷ đặt phòng. Email xác nhận huỷ sẽ được gửi tới bạn.');
		},
		onError: (error) => message.error(error.message),
	});

	function confirmCancel(target: Reservation) {
		modal.confirm({
			title: `Huỷ đặt phòng ${target.code}?`,
			content: 'Đặt phòng đang trong thời hạn huỷ miễn phí. Thao tác này không thể hoàn tác.',
			okText: 'Huỷ đặt phòng',
			okButtonProps: { danger: true },
			cancelText: 'Giữ lại',
			onOk: () => cancel.mutateAsync(target.code),
		});
	}

	return (
		<section className="container-site flex flex-col items-center gap-10 py-14 lg:py-16">
			<div className="flex flex-col items-center gap-3 text-center">
				<p className="eyebrow">Quản lý đặt phòng</p>
				<h1 className="font-serif text-4xl text-forest">Tra cứu đặt phòng</h1>
				<p className="max-w-lg text-[15px]">
					Nhập mã đặt phòng và email đã dùng khi đặt để xem chi tiết hoặc huỷ đặt phòng.
				</p>
			</div>

			<Form<LookupValues>
				layout="vertical"
				requiredMark={false}
				onFinish={(values) => lookup.mutate(values)}
				className="grid w-full max-w-[720px] gap-x-4 border border-line bg-white p-6 md:grid-cols-[1fr_1fr_auto] md:items-end md:p-8"
			>
				<Form.Item<LookupValues>
					label="Mã đặt phòng"
					name="code"
					rules={[{ required: true, whitespace: true, message: 'Nhập mã đặt phòng' }]}
				>
					<Input placeholder="HS-261120-AB12" className="uppercase" />
				</Form.Item>
				<Form.Item<LookupValues>
					label="Email"
					name="email"
					rules={[
						{ required: true, message: 'Nhập email' },
						{ type: 'email', message: 'Email chưa đúng định dạng' },
					]}
				>
					<Input placeholder="email@domain.com" inputMode="email" />
				</Form.Item>
				<Form.Item>
					<Button type="submit" block disabled={lookup.isPending}>
						<Icon name="search" />
						{lookup.isPending ? 'Đang tìm…' : 'Tra cứu'}
					</Button>
				</Form.Item>
				<p className="text-xs text-muted md:col-span-3">
					Dữ liệu demo: mã <b>HS-DEMO-0001</b> · email <b>demo@example.com</b>
				</p>
			</Form>

			{reservation && (
				<div className="flex w-full max-w-[880px] flex-col gap-4">
					<ReservationDetails
						reservation={reservation}
						checkInTime={info.checkInTime}
						checkOutTime={info.checkOutTime}
					/>
					{canCancel(reservation) ? (
						<div className="flex flex-col gap-3 border border-line p-5 sm:flex-row sm:items-center sm:justify-between">
							<p className="text-sm">
								Bạn có thể huỷ miễn phí đến hết{' '}
								<b className="lining-nums">{formatStayDate(reservation.freeCancelUntil ?? reservation.checkIn)}</b>.
							</p>
							<Button variant="outline-dark" size="sm" onClick={() => confirmCancel(reservation)}>
								Huỷ đặt phòng
							</Button>
						</div>
					) : (
						reservation.status !== 'cancelled' && (
							<p className="border border-line p-5 text-sm">
								Đặt phòng này không còn được huỷ trực tuyến. Vui lòng liên hệ{' '}
								<a href={info.phoneHref} className="font-semibold text-gold lining-nums">
									{info.phone}
								</a>{' '}
								để được hỗ trợ.
							</p>
						)
					)}
				</div>
			)}
		</section>
	);
}
