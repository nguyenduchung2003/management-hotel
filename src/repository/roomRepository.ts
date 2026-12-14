import { AMENITIES, RATE_PLANS, ROOMS } from '@/mocks/rooms';
import { ApiError, apiGetOr } from '@/repository/apiClient';
import { respond } from '@/repository/mockClient';
import type { Amenity, RatePlan, Room } from '@/types/homestay';

// Hạng phòng do quản trị quản lý (fe_admin → Hạng phòng).

// GET /api/rooms
export function getRooms(): Promise<Room[]> {
	return apiGetOr('/rooms', ROOMS);
}

// GET /api/rooms/:slug
export async function getRoomBySlug(slug: string): Promise<Room | undefined> {
	try {
		return await apiGetOr(`/rooms/${encodeURIComponent(slug)}`, ROOMS.find((room) => room.slug === slug));
	} catch (error) {
		if (error instanceof ApiError && error.status === 404) return undefined;
		throw error;
	}
}

// Tiện nghi gắn với bộ icon của site — cố định.
export function getAmenities(): Promise<Amenity[]> {
	return respond(AMENITIES, 0);
}

// GET /api/rate-plans
export function getRatePlans(): Promise<RatePlan[]> {
	return apiGetOr('/rate-plans', RATE_PLANS);
}
