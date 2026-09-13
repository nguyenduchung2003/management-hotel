'use client';

import Image from 'next/image';
import { Divider } from 'antd';
import { StatusBadge } from '@/components/atoms/StatusBadge';
import { PriceTag } from '@/components/atoms/PriceTag';
import { formatDate } from '@/utils/format';
import type { BookingStatus, GuestInfo } from '@/types/booking';

interface BookingSummaryCardProps {
	image: string;
	propertyName: string;
	roomTypeName: string;
	checkIn: string;
	checkOut: string;
	nights: number;
	rooms: number;
	guests: number;
	pricePerNight: number;
	totalPrice: number;
	code?: string;
	status?: BookingStatus;
	guestInfo?: GuestInfo;
}

export function BookingSummaryCard({
	image,
	propertyName,
	roomTypeName,
	checkIn,
	checkOut,
	nights,
	rooms,
	guests,
	pricePerNight,
	totalPrice,
	code,
	status,
	guestInfo,
}: BookingSummaryCardProps) {
	return (
		<div className="rounded-xl border border-gray-100 p-4">
			<div className="flex gap-3">
				<div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg">
					<Image
						src={image}
						alt={propertyName}
						fill
						unoptimized
						className="object-cover"
					/>
				</div>
				<div>
					<p className="font-semibold text-gray-900">{propertyName}</p>
					<p className="text-sm text-gray-600">{roomTypeName}</p>
					{status && (
						<div className="mt-1">
							<StatusBadge status={status} />
						</div>
					)}
				</div>
			</div>

			<Divider className="my-3" />

			{code && (
				<p className="mb-2 text-sm">
					Mã đặt phòng: <span className="font-mono font-semibold">{code}</span>
				</p>
			)}

			<div className="space-y-1 text-sm text-gray-700">
				<div className="flex justify-between">
					<span>Nhận phòng</span>
					<span className="font-medium">{formatDate(checkIn)}</span>
				</div>
				<div className="flex justify-between">
					<span>Trả phòng</span>
					<span className="font-medium">{formatDate(checkOut)}</span>
				</div>
				<div className="flex justify-between">
					<span>Số đêm</span>
					<span className="font-medium">{nights}</span>
				</div>
				<div className="flex justify-between">
					<span>Số phòng</span>
					<span className="font-medium">{rooms}</span>
				</div>
				<div className="flex justify-between">
					<span>Số khách</span>
					<span className="font-medium">{guests}</span>
				</div>
			</div>

			<Divider className="my-3" />

			<div className="space-y-1 text-sm text-gray-700">
				<div className="flex justify-between">
					<span>
						{pricePerNight.toLocaleString('vi-VN')}đ x {nights} đêm x {rooms} phòng
					</span>
					<span>{totalPrice.toLocaleString('vi-VN')}đ</span>
				</div>
				<div className="flex justify-between text-base font-semibold text-gray-900">
					<span>Tổng cộng</span>
					<PriceTag amount={totalPrice} />
				</div>
			</div>

			{guestInfo && (
				<>
					<Divider className="my-3" />
					<div className="text-sm text-gray-700">
						<p className="font-medium text-gray-900">Thông tin khách</p>
						<p>
							{guestInfo.gender === 'male' ? 'Ông' : 'Bà'} {guestInfo.fullName}
						</p>
						<p>{guestInfo.phone}</p>
						<p>{guestInfo.email}</p>
						{guestInfo.note && (
							<p className="italic text-gray-500">Ghi chú: {guestInfo.note}</p>
						)}
					</div>
				</>
			)}

			{guestInfo?.invoice && (
				<>
					<Divider className="my-3" />
					<div className="text-sm text-gray-700">
						<p className="font-medium text-gray-900">Thông tin xuất hoá đơn</p>
						<p>{guestInfo.invoice.companyName}</p>
						<p>MST: {guestInfo.invoice.taxCode}</p>
						<p>{guestInfo.invoice.address}</p>
					</div>
				</>
			)}
		</div>
	);
}
