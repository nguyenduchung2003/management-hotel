import { PROPERTIES } from '@/mocks/properties';
import { REVIEWS } from '@/mocks/reviews';
import type { Property, PropertySearchFilters, Review, RoomType } from '@/types/property';

function delay<T>(value: T, ms = 200): Promise<T> {
	return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export async function getProperties(filters: PropertySearchFilters = {}): Promise<Property[]> {
	const { keyword, city, type, guests, minPrice, maxPrice, amenityIds } = filters;

	const result = PROPERTIES.filter((property) => {
		if (type && property.type !== type) return false;
		if (city && property.city !== city) return false;

		if (keyword) {
			const haystack = `${property.name} ${property.city}`.toLowerCase();
			if (!haystack.includes(keyword.toLowerCase())) return false;
		}

		if (guests && !property.roomTypes.some((room) => room.maxGuests >= guests)) return false;

		if (amenityIds?.length && !amenityIds.every((id) => property.amenityIds.includes(id))) {
			return false;
		}

		const cheapestRoom = Math.min(...property.roomTypes.map((room) => room.pricePerNight));
		if (minPrice && cheapestRoom < minPrice) return false;
		if (maxPrice && cheapestRoom > maxPrice) return false;

		return true;
	});

	return delay(result);
}

export async function getPropertyBySlug(slug: string): Promise<Property | undefined> {
	return delay(PROPERTIES.find((property) => property.slug === slug));
}

export async function getPropertyById(id: string): Promise<Property | undefined> {
	return delay(PROPERTIES.find((property) => property.id === id));
}

export async function getRoomType(
	propertyId: string,
	roomTypeId: string,
): Promise<RoomType | undefined> {
	const property = PROPERTIES.find((item) => item.id === propertyId);
	return delay(property?.roomTypes.find((room) => room.id === roomTypeId));
}

export async function getReviewsByProperty(propertyId: string): Promise<Review[]> {
	return delay(REVIEWS.filter((review) => review.propertyId === propertyId));
}

export function getCities(): string[] {
	return Array.from(new Set(PROPERTIES.map((property) => property.city)));
}

export interface Destination {
	city: string;
	image: string;
	propertyCount: number;
}

export function getFeaturedDestinations(): Destination[] {
	return getCities().map((city) => {
		const properties = PROPERTIES.filter((property) => property.city === city);
		return { city, image: properties[0].images[0], propertyCount: properties.length };
	});
}

export async function getFeaturedProperties(limit = 6): Promise<Property[]> {
	const sorted = [...PROPERTIES].sort((a, b) => b.rating - a.rating);
	return delay(sorted.slice(0, limit));
}
