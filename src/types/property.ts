export type PropertyType = 'hotel' | 'homestay';

export type AmenityId =
	| 'wifi'
	| 'parking'
	| 'pool'
	| 'breakfast'
	| 'air-conditioner'
	| 'kitchen'
	| 'washer'
	| 'pet-friendly'
	| 'bbq'
	| 'gym'
	| 'front-desk-24h'
	| 'view';

export interface Amenity {
	id: AmenityId;
	label: string;
}

export interface RoomType {
	id: string;
	propertyId: string;
	name: string;
	description: string;
	images: string[];
	maxGuests: number;
	bedType: string;
	areaM2: number;
	amenityIds: AmenityId[];
	pricePerNight: number;
	totalRooms: number;
}

export interface Review {
	id: string;
	propertyId: string;
	guestName: string;
	avatar: string;
	rating: number;
	comment: string;
	createdAt: string;
}

export interface Property {
	id: string;
	slug: string;
	name: string;
	type: PropertyType;
	city: string;
	address: string;
	description: string;
	images: string[];
	amenityIds: AmenityId[];
	rating: number;
	reviewCount: number;
	checkInTime: string;
	checkOutTime: string;
	cancellationPolicy: string;
	roomTypes: RoomType[];
}

export interface PropertySearchFilters {
	keyword?: string;
	city?: string;
	type?: PropertyType;
	guests?: number;
	minPrice?: number;
	maxPrice?: number;
	amenityIds?: AmenityId[];
	checkIn?: string;
	checkOut?: string;
}
