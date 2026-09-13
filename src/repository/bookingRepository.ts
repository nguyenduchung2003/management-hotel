import { SEED_BOOKINGS } from '@/mocks/bookings';
import { getPropertyById, getRoomType } from '@/repository/propertyRepository';
import type { Booking, CreateBookingInput } from '@/types/booking';
import { calcNights, generateBookingCode } from '@/utils/format';

const STORAGE_KEY = 'qlks_bookings';

function delay<T>(value: T, ms = 200): Promise<T> {
	return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

function readAll(): Booking[] {
	if (typeof window === 'undefined') return SEED_BOOKINGS;

	const raw = window.localStorage.getItem(STORAGE_KEY);
	if (!raw) {
		window.localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_BOOKINGS));
		return SEED_BOOKINGS;
	}

	try {
		return JSON.parse(raw) as Booking[];
	} catch {
		return SEED_BOOKINGS;
	}
}

function writeAll(bookings: Booking[]): void {
	if (typeof window === 'undefined') return;
	window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}

export async function getBookingsByUser(userId: string): Promise<Booking[]> {
	const bookings = readAll()
		.filter((booking) => booking.userId === userId)
		.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

	return delay(bookings);
}

export async function getBookingByCode(code: string): Promise<Booking | undefined> {
	return delay(readAll().find((booking) => booking.code === code));
}

export async function createBooking(input: CreateBookingInput): Promise<Booking> {
	const property = await getPropertyById(input.propertyId);
	const roomType = await getRoomType(input.propertyId, input.roomTypeId);

	if (!property || !roomType) {
		throw new Error('Không tìm thấy loại phòng bạn chọn.');
	}

	const nights = calcNights(input.checkIn, input.checkOut);

	const booking: Booking = {
		code: generateBookingCode(),
		userId: input.userId,
		propertyId: property.id,
		propertyName: property.name,
		propertySlug: property.slug,
		propertyImage: property.images[0],
		roomTypeId: roomType.id,
		roomTypeName: roomType.name,
		checkIn: input.checkIn,
		checkOut: input.checkOut,
		nights,
		rooms: input.rooms,
		guests: input.guests,
		pricePerNight: roomType.pricePerNight,
		totalPrice: roomType.pricePerNight * nights * input.rooms,
		status: 'confirmed',
		guestInfo: input.guestInfo,
		createdAt: new Date().toISOString(),
	};

	writeAll([booking, ...readAll()]);
	return delay(booking, 400);
}

export async function cancelBooking(code: string): Promise<Booking> {
	const all = readAll();
	const index = all.findIndex((booking) => booking.code === code);

	if (index === -1) {
		throw new Error('Không tìm thấy đơn đặt phòng.');
	}

	all[index] = { ...all[index], status: 'cancelled' };
	writeAll(all);
	return delay(all[index]);
}
