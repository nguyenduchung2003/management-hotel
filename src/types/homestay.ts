import type { IconName } from '@/components/ui/Icon';

export interface HomestayInfo {
	name: string;
	tagline: string;
	intro: string;
	address: string;
	phone: string;
	phoneHref: string;
	zaloHref: string;
	email: string;
	checkInTime: string;
	checkOutTime: string;
	foundedYear: number;
	roomCount: number;
	rating: number;
	reviewCount: number;
	guestsServed: string;
	mapQuery: string;
	social: { facebook: string; instagram: string; youtube: string };
}

export type AmenityId =
	| 'wifi'
	| 'air-conditioner'
	| 'smart-tv'
	| 'shower'
	| 'bathtub'
	| 'minibar'
	| 'safe'
	| 'toiletries'
	| 'cotton-linen'
	| 'housekeeping'
	| 'breakfast'
	| 'balcony'
	| 'non-smoking'
	| 'work-desk'
	| 'skylight';

export interface Amenity {
	id: AmenityId;
	label: string;
	icon: IconName;
}

export type RoomCategory = 'standard' | 'deluxe' | 'suite' | 'family' | 'duplex';

export interface Room {
	id: string;
	slug: string;
	name: string;
	category: RoomCategory;
	summary: string;
	description: string[];
	images: string[];
	areaM2: number;
	maxAdults: number;
	maxChildren: number;
	bedType: string;
	view: string;
	/** Giá niêm yết (giá trên OTA) — chỉ để hiển thị gạch ngang. */
	listPrice: number;
	/** Giá đặt trực tiếp / đêm cho gói linh hoạt. */
	basePrice: number;
	amenityIds: AmenityId[];
	totalUnits: number;
	featured: boolean;
}

export interface RatePlan {
	id: string;
	name: string;
	description: string;
	priceFactor: number;
	includesBreakfast: boolean;
	refundable: boolean;
	/** Số ngày trước ngày nhận phòng được huỷ miễn phí; null = không hoàn huỷ. */
	freeCancelDays: number | null;
}

export interface HeroSlide {
	id: string;
	eyebrow: string;
	title: string;
	description: string;
	image: string;
	cta: { label: string; href: string };
}

export type OfferCategory = 'package' | 'seasonal' | 'long-stay' | 'couple';

export interface Offer {
	id: string;
	slug: string;
	title: string;
	description: string;
	terms: string[];
	image: string;
	badge: string;
	price: number;
	priceUnit: string;
	category: OfferCategory;
	promoCode?: string;
	validUntil: string;
}

export interface ServiceFeature {
	id: string;
	slug: string;
	eyebrow: string;
	name: string;
	teaser: string;
	description: string;
	image: string;
	info: { icon: IconName; label: string }[];
	primaryCta: string;
}

export interface ExtraService {
	icon: IconName;
	label: string;
}

export interface Review {
	id: string;
	author: string;
	content: string;
	rating: number;
	source: string;
	image: string;
}

export type GalleryCategory = 'rooms' | 'common' | 'dining' | 'spa' | 'old-quarter';

export interface GalleryImage {
	id: string;
	src: string;
	caption: string;
	category: GalleryCategory;
	orientation: 'portrait' | 'landscape' | 'square';
}

export interface Faq {
	id: string;
	question: string;
	answer: string;
}

export interface Award {
	platform: string;
	score: string;
	label: string;
}

export interface CoreValue {
	icon: IconName;
	title: string;
	description: string;
}

export interface Stat {
	value: string;
	label: string;
}

export interface TravelDirection {
	icon: IconName;
	from: string;
	detail: string;
}

/** Ảnh đơn lẻ trên các trang — quản trị thay theo mùa/dịp lễ (fe_admin → Nội dung website). */
export interface SiteImages {
	homeFacade: string;
	homeInterior: string;
	homeTourBanner: string;
	roomsHero: string;
	offersHero: string;
	servicesHero: string;
	galleryHero: string;
	galleryVideoCover: string;
	aboutHero: string;
	aboutOldHouse: string;
	aboutHost: string;
	contactHero: string;
	bestPricePopup: string;
}
