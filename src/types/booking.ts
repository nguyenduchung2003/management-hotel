export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export type Gender = 'male' | 'female';

export interface InvoiceInfo {
	companyName: string;
	taxCode: string;
	address: string;
}

export interface GuestInfo {
	gender: Gender;
	fullName: string;
	phone: string;
	email: string;
	note?: string;
	invoice?: InvoiceInfo;
}

export interface Booking {
	code: string;
	userId: string;
	propertyId: string;
	propertyName: string;
	propertySlug: string;
	propertyImage: string;
	roomTypeId: string;
	roomTypeName: string;
	checkIn: string;
	checkOut: string;
	nights: number;
	rooms: number;
	guests: number;
	pricePerNight: number;
	totalPrice: number;
	status: BookingStatus;
	guestInfo: GuestInfo;
	createdAt: string;
}

export interface CreateBookingInput {
	userId: string;
	propertyId: string;
	roomTypeId: string;
	checkIn: string;
	checkOut: string;
	rooms: number;
	guests: number;
	guestInfo: GuestInfo;
}
