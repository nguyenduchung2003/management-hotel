import dayjs from 'dayjs';
import { ApiError, apiGet, apiPost } from '@/repository/apiClient';
import { getRatePlans, getRooms } from '@/repository/roomRepository';
import type {
	Addon,
	CreateReservationInput,
	Promotion,
	Reservation,
	RoomAvailability,
	StaySearch,
} from '@/types/reservation';
import { rateOptionFor } from '@/utils/pricing';

// Mỗi hàm gọi một endpoint của mock-api (xem mock-api/src/routes.ts). Số tiền, tồn kho và trạng thái
// đều do máy chủ quyết định; phía FE chỉ hiển thị. Chỉ gọi được ở client component.

interface AvailabilityRow {
	roomId: string;
	slug: string;
	totalUnits: number;
	availableUnits: number;
	fitsGuests: boolean;
}

function availabilityQuery(stay: StaySearch): string {
	return new URLSearchParams({
		checkIn: stay.checkIn,
		checkOut: stay.checkOut,
		adults: String(stay.adults),
		children: String(stay.children),
	}).toString();
}

// GET /api/availability?checkIn&checkOut&adults&children
export async function searchAvailability(stay: StaySearch): Promise<RoomAvailability[]> {
	const [rows, rooms, ratePlans] = await Promise.all([
		apiGet<AvailabilityRow[]>(`/availability?${availabilityQuery(stay)}`),
		getRooms(),
		getRatePlans(),
	]);

	return rooms.map((room) => {
		const row = rows.find((item) => item.slug === room.slug);
		return {
			room,
			availableUnits: row?.availableUnits ?? 0,
			fitsGuests: row?.fitsGuests ?? false,
			rates: ratePlans.map((plan) => rateOptionFor(room, plan)),
		};
	});
}

export async function getRoomAvailability(
	roomSlug: string,
	stay: StaySearch,
): Promise<RoomAvailability | undefined> {
	const all = await searchAvailability(stay);
	return all.find((item) => item.room.slug === roomSlug);
}

// GET /api/addons
export function getAddons(): Promise<Addon[]> {
	return apiGet<Addon[]>('/addons');
}

// POST /api/promotions/validate
export function validatePromotion(code: string, nights: number): Promise<Promotion> {
	return apiPost<Promotion>('/promotions/validate', { code: code.trim(), nights });
}

// POST /api/reservations
export function createReservation(input: CreateReservationInput): Promise<Reservation> {
	return apiPost<Reservation>('/reservations', input);
}

// GET /api/reservations/:code
export async function getReservation(code: string): Promise<Reservation | undefined> {
	try {
		return await apiGet<Reservation>(`/reservations/${encodeURIComponent(code)}`);
	} catch (error) {
		if (error instanceof ApiError && error.status === 404) return undefined;
		throw error;
	}
}

// POST /api/reservations/lookup  { code, email }
export function findReservation(code: string, email: string): Promise<Reservation> {
	return apiPost<Reservation>('/reservations/lookup', { code: code.trim(), email: email.trim() });
}

// POST /api/payments/confirm  (mô phỏng cổng thanh toán báo thành công)
export function confirmPayment(code: string): Promise<Reservation> {
	return apiPost<Reservation>('/payments/confirm', { code });
}

/** Gợi ý hiển thị nút huỷ; máy chủ vẫn kiểm tra lại khi huỷ thật. */
export function canCancel(reservation: Reservation): boolean {
	if (
		(reservation.status !== 'pending_payment' && reservation.status !== 'confirmed') ||
		!reservation.refundable ||
		!reservation.freeCancelUntil
	) {
		return false;
	}
	return !dayjs().startOf('day').isAfter(dayjs(reservation.freeCancelUntil));
}

// POST /api/reservations/:code/cancel  { email }
export function cancelReservation(code: string, email: string): Promise<Reservation> {
	return apiPost<Reservation>(`/reservations/${encodeURIComponent(code)}/cancel`, {
		email: email.trim(),
	});
}
