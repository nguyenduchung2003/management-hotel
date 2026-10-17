import {
	EXTRA_SERVICES,
	GALLERY,
	HERO_SLIDES,
	OFFERS,
	REVIEWS,
	SERVICE_FEATURES,
} from '@/mocks/content';
import { respond } from '@/repository/mockClient';
import type {
	ExtraService,
	GalleryImage,
	HeroSlide,
	Offer,
	Review,
	ServiceFeature,
} from '@/types/homestay';

// GET /api/hero-slides
export function getHeroSlides(): Promise<HeroSlide[]> {
	return respond(HERO_SLIDES);
}

// GET /api/offers
export function getOffers(): Promise<Offer[]> {
	return respond(OFFERS);
}

// GET /api/services
export function getServiceFeatures(): Promise<ServiceFeature[]> {
	return respond(SERVICE_FEATURES);
}

// GET /api/services/extra
export function getExtraServices(): Promise<ExtraService[]> {
	return respond(EXTRA_SERVICES);
}

// GET /api/reviews
export function getReviews(): Promise<Review[]> {
	return respond(REVIEWS);
}

// GET /api/gallery
export function getGallery(): Promise<GalleryImage[]> {
	return respond(GALLERY);
}
