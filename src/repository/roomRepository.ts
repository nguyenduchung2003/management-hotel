import { AMENITIES, RATE_PLANS, ROOMS } from '@/mocks/rooms';
import { respond } from '@/repository/mockClient';
import type { Amenity, RatePlan, Room } from '@/types/homestay';

// GET /api/rooms
export function getRooms(): Promise<Room[]> {
	return respond(ROOMS);
}

// GET /api/rooms/:slug
export function getRoomBySlug(slug: string): Promise<Room | undefined> {
	return respond(ROOMS.find((room) => room.slug === slug));
}

// GET /api/amenities
export function getAmenities(): Promise<Amenity[]> {
	return respond(AMENITIES, 0);
}

// GET /api/rate-plans
export function getRatePlans(): Promise<RatePlan[]> {
	return respond(RATE_PLANS, 0);
}
