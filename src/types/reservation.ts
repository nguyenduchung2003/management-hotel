import type { RatePlan, Room } from '@/types/homestay';

/** Ngày dạng YYYY-MM-DD. */
export interface StaySearch {
	checkIn: string;
	checkOut: string;
	adults: number;
	children: number;
	promo?: string;
}

export interface Addon {
	id: string;
	name: string;
	price: number;
	unit: 'per_stay' | 'per_night';
}

export interface Promotion {
	code: string;
	label: string;
	type: 'percent' | 'fixed';
	value: number;
	minNights: number;
}

export interface RateOption {
	ratePlan: RatePlan;
	pricePerNight: number;
	listPrice: number;
}

export interface RoomAvailability {
	room: Room;
	availableUnits: number;
	fitsGuests: boolean;
	rates: RateOption[];
}

export interface QuoteLine {
	label: string;
	amount: number;
}

export interface BookingQuote {
	nights: number;
	pricePerNight: number;
	roomSubtotal: number;
	addonsTotal: number;
	discount: number;
	total: number;
	lines: QuoteLine[];
}

export type PaymentMethod = 'card' | 'vnpay' | 'momo' | 'pay_at_property';
// Các trạng thái do nhân viên cập nhật bên admin (nhận phòng, trả phòng, không đến, hoàn tiền) cũng
// hiện ở trang tra cứu của khách.
export type ReservationStatus =
	| 'pending_payment'
	| 'confirmed'
	| 'checked_in'
	| 'checked_out'
	| 'cancelled'
	| 'no_show';
export type PaymentStatus = 'unpaid' | 'paid' | 'refunded';

export interface GuestDetails {
	title: 'mr' | 'ms';
	fullName: string;
	email: string;
	phone: string;
	country: string;
	arrivalTime: string;
	specialRequest?: string;
}

export interface Reservation {
	code: string;
	status: ReservationStatus;
	paymentStatus: PaymentStatus;
	paymentMethod: PaymentMethod;
	roomId: string;
	roomSlug: string;
	roomName: string;
	roomImage: string;
	ratePlanId: string;
	ratePlanName: string;
	refundable: boolean;
	/** Hạn huỷ miễn phí (YYYY-MM-DD), null nếu không hoàn huỷ. */
	freeCancelUntil: string | null;
	checkIn: string;
	checkOut: string;
	nights: number;
	adults: number;
	children: number;
	addons: { id: string; name: string; amount: number }[];
	promoCode?: string;
	guest: GuestDetails;
	quote: BookingQuote;
	createdAt: string;
}

export interface CreateReservationInput {
	roomSlug: string;
	ratePlanId: string;
	stay: StaySearch;
	addonIds: string[];
	promoCode?: string;
	guest: GuestDetails;
	paymentMethod: PaymentMethod;
	acceptedTerms: boolean;
}

export interface ContactInquiry {
	fullName: string;
	phone: string;
	email?: string;
	date?: string;
	topic: string;
	message: string;
	consent: boolean;
}
