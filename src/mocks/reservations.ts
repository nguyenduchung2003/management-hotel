import type { Addon, Promotion, Reservation } from '@/types/reservation';
import { photo } from '@/utils/image';

export const ADDONS: Addon[] = [
	{ id: 'airport-transfer', name: 'Đưa đón sân bay Nội Bài (1 chiều)', price: 350000, unit: 'per_stay' },
	{ id: 'celebration', name: 'Trang trí kỷ niệm / sinh nhật', price: 450000, unit: 'per_stay' },
	{ id: 'afternoon-tea', name: 'Set trà chiều cho 2 người', price: 250000, unit: 'per_stay' },
	{ id: 'extra-bed', name: 'Thêm giường phụ', price: 300000, unit: 'per_night' },
];

export const PROMOTIONS: Promotion[] = [
	{ code: 'DATSOM', label: 'Ưu đãi đặt sớm 10%', type: 'percent', value: 10, minNights: 1 },
	{ code: 'DAINGAY', label: 'Lưu trú dài ngày 15%', type: 'percent', value: 15, minNights: 5 },
	{ code: 'PHOCO', label: 'Gói trải nghiệm phố cổ 12%', type: 'percent', value: 12, minNights: 2 },
	{ code: 'CHOTNHANH', label: 'Đặt phút chót -100.000đ', type: 'fixed', value: 100000, minNights: 1 },
];

/** Đặt phòng mẫu để thử trang "Tra cứu đặt phòng": mã HS-DEMO-0001 / demo@example.com */
export const SEED_RESERVATIONS: Reservation[] = [
	{
		code: 'HS-DEMO-0001',
		status: 'confirmed',
		paymentStatus: 'paid',
		paymentMethod: 'vnpay',
		roomId: 'room-deluxe-balcony',
		roomSlug: 'deluxe-balcony',
		roomName: 'Deluxe Balcony',
		roomImage: photo('hs-deluxe-1', 1400, 933),
		ratePlanId: 'flex-breakfast',
		ratePlanName: 'Bao gồm bữa sáng',
		refundable: true,
		freeCancelUntil: '2027-01-17',
		checkIn: '2027-01-20',
		checkOut: '2027-01-22',
		nights: 2,
		adults: 2,
		children: 0,
		addons: [{ id: 'airport-transfer', name: 'Đưa đón sân bay Nội Bài (1 chiều)', amount: 350000 }],
		promoCode: 'DATSOM',
		guest: {
			title: 'mr',
			fullName: 'Nguyễn Văn A',
			email: 'demo@example.com',
			phone: '0912345678',
			country: 'Việt Nam',
			arrivalTime: '14:00 – 15:00',
		},
		quote: {
			nights: 2,
			pricePerNight: 890000,
			roomSubtotal: 1780000,
			addonsTotal: 350000,
			discount: 178000,
			total: 1952000,
			lines: [
				{ label: '890.000đ × 2 đêm', amount: 1780000 },
				{ label: 'Đưa đón sân bay Nội Bài (1 chiều)', amount: 350000 },
				{ label: 'Ưu đãi (DATSOM)', amount: -178000 },
			],
		},
		createdAt: '2026-10-01T09:00:00.000Z',
	},
];
