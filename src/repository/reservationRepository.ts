import dayjs from 'dayjs';
import { ADDONS, PROMOTIONS, SEED_RESERVATIONS } from '@/mocks/reservations';
import { RATE_PLANS, ROOMS } from '@/mocks/rooms';
import { fail, readStorage, respond, writeStorage } from '@/repository/mockClient';
import type { Room } from '@/types/homestay';
import type {
	Addon,
	CreateReservationInput,
	Promotion,
	Reservation,
	RoomAvailability,
	StaySearch,
} from '@/types/reservation';
import {
	addonAmount,
	calculateQuote,
	freeCancelDeadline,
	promotionError,
	rateOptionFor,
} from '@/utils/pricing';
import { nightsBetween } from '@/utils/stay';

// Mock dùng localStorage nên chỉ gọi được ở client component.
const STORAGE_KEY = 'hs_reservations';

function allReservations(): Reservation[] {
	return readStorage(STORAGE_KEY, SEED_RESERVATIONS);
}

function saveReservations(reservations: Reservation[]): void {
	writeStorage(STORAGE_KEY, reservations);
}

function bookedUnits(roomId: string, stay: StaySearch, reservations: Reservation[]): number {
	return reservations.filter(
		(item) =>
			item.roomId === roomId &&
			item.status !== 'cancelled' &&
			item.checkIn < stay.checkOut &&
			item.checkOut > stay.checkIn,
	).length;
}

function fitsGuests(room: Room, stay: StaySearch): boolean {
	return (
		stay.adults <= room.maxAdults && stay.adults + stay.children <= room.maxAdults + room.maxChildren
	);
}

function availabilityFor(room: Room, stay: StaySearch, reservations: Reservation[]): RoomAvailability {
	return {
		room,
		availableUnits: Math.max(0, room.totalUnits - bookedUnits(room.id, stay, reservations)),
		fitsGuests: fitsGuests(room, stay),
		rates: RATE_PLANS.map((plan) => rateOptionFor(room, plan)),
	};
}

function generateCode(): string {
	const date = dayjs().format('YYMMDD');
	const random = Math.random().toString(36).slice(2, 6).toUpperCase();
	return `HS-${date}-${random}`;
}

// GET /api/availability?checkIn&checkOut&adults&children
export function searchAvailability(stay: StaySearch): Promise<RoomAvailability[]> {
	const reservations = allReservations();
	return respond(ROOMS.map((room) => availabilityFor(room, stay, reservations)), 300);
}

// GET /api/availability/:roomSlug?checkIn&checkOut&adults&children
export function getRoomAvailability(
	roomSlug: string,
	stay: StaySearch,
): Promise<RoomAvailability | undefined> {
	const room = ROOMS.find((item) => item.slug === roomSlug);
	return respond(room ? availabilityFor(room, stay, allReservations()) : undefined);
}

// GET /api/addons
export function getAddons(): Promise<Addon[]> {
	return respond(ADDONS);
}

// POST /api/promotions/validate
export function validatePromotion(code: string, nights: number): Promise<Promotion> {
	const promotion = PROMOTIONS.find((item) => item.code === code.trim().toUpperCase());
	const error = promotionError(promotion, nights);
	return error || !promotion ? fail(error ?? 'Mã ưu đãi không hợp lệ.') : respond(promotion);
}

// POST /api/reservations
export async function createReservation(input: CreateReservationInput): Promise<Reservation> {
	if (!input.acceptedTerms) return fail('Vui lòng đồng ý với điều khoản đặt phòng.');

	const room = ROOMS.find((item) => item.slug === input.roomSlug);
	const ratePlan = RATE_PLANS.find((item) => item.id === input.ratePlanId);
	if (!room || !ratePlan) return fail('Không tìm thấy hạng phòng hoặc gói giá đã chọn.');

	const reservations = allReservations();
	const availability = availabilityFor(room, input.stay, reservations);
	if (!availability.fitsGuests) return fail('Số khách vượt quá sức chứa của phòng.');
	if (availability.availableUnits === 0) return fail('Rất tiếc, phòng vừa hết trong thời gian bạn chọn.');

	const nights = nightsBetween(input.stay.checkIn, input.stay.checkOut);
	const addons = ADDONS.filter((addon) => input.addonIds.includes(addon.id));
	let promotion: Promotion | undefined;
	if (input.promoCode) {
		promotion = PROMOTIONS.find((item) => item.code === input.promoCode);
		const error = promotionError(promotion, nights);
		if (error) return fail(error);
	}

	const quote = calculateQuote({
		pricePerNight: rateOptionFor(room, ratePlan).pricePerNight,
		nights,
		addons,
		promotion,
	});
	const payAtProperty = input.paymentMethod === 'pay_at_property';

	const reservation: Reservation = {
		code: generateCode(),
		status: payAtProperty ? 'confirmed' : 'pending_payment',
		paymentStatus: 'unpaid',
		paymentMethod: input.paymentMethod,
		roomId: room.id,
		roomSlug: room.slug,
		roomName: room.name,
		roomImage: room.images[0],
		ratePlanId: ratePlan.id,
		ratePlanName: ratePlan.name,
		refundable: ratePlan.refundable,
		freeCancelUntil: freeCancelDeadline(input.stay.checkIn, ratePlan),
		checkIn: input.stay.checkIn,
		checkOut: input.stay.checkOut,
		nights,
		adults: input.stay.adults,
		children: input.stay.children,
		addons: addons.map((addon) => ({
			id: addon.id,
			name: addon.name,
			amount: addonAmount(addon, nights),
		})),
		promoCode: promotion?.code,
		guest: input.guest,
		quote,
		createdAt: new Date().toISOString(),
	};

	saveReservations([reservation, ...reservations]);
	return respond(reservation, 600);
}

// GET /api/reservations/:code
export function getReservation(code: string): Promise<Reservation | undefined> {
	return respond(allReservations().find((item) => item.code === code));
}

// POST /api/reservations/lookup  { code, email }
export function findReservation(code: string, email: string): Promise<Reservation> {
	const found = allReservations().find(
		(item) =>
			item.code === code.trim().toUpperCase() &&
			item.guest.email.toLowerCase() === email.trim().toLowerCase(),
	);
	return found ? respond(found) : fail('Không tìm thấy đặt phòng với mã và email đã nhập.');
}

// POST /api/payments/callback (mô phỏng cổng thanh toán trả kết quả thành công)
export function confirmPayment(code: string): Promise<Reservation> {
	const reservations = allReservations();
	const index = reservations.findIndex((item) => item.code === code);
	if (index === -1) return fail('Không tìm thấy đặt phòng.');

	reservations[index] = { ...reservations[index], status: 'confirmed', paymentStatus: 'paid' };
	saveReservations(reservations);
	return respond(reservations[index], 800);
}

export function canCancel(reservation: Reservation): boolean {
	if (reservation.status === 'cancelled' || !reservation.refundable || !reservation.freeCancelUntil) {
		return false;
	}
	return !dayjs().startOf('day').isAfter(dayjs(reservation.freeCancelUntil));
}

// POST /api/reservations/:code/cancel  { email }
export function cancelReservation(code: string, email: string): Promise<Reservation> {
	const reservations = allReservations();
	const index = reservations.findIndex(
		(item) => item.code === code && item.guest.email.toLowerCase() === email.trim().toLowerCase(),
	);
	if (index === -1) return fail('Không tìm thấy đặt phòng.');
	if (!canCancel(reservations[index])) return fail('Đặt phòng này không còn được huỷ miễn phí.');

	reservations[index] = { ...reservations[index], status: 'cancelled' };
	saveReservations(reservations);
	return respond(reservations[index]);
}
