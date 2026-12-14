import { EXTRA_SERVICES, GALLERY, HERO_SLIDES, OFFERS, REVIEWS, SERVICE_FEATURES, SITE_IMAGES } from '@/mocks/content';
import { apiGetOr } from '@/repository/apiClient';
import { respond } from '@/repository/mockClient';
import type {
	ExtraService,
	GalleryImage,
	HeroSlide,
	Offer,
	Review,
	ServiceFeature,
	SiteImages,
} from '@/types/homestay';

// Nội dung do quản trị sửa trong fe_admin (mock-api lọc sẵn mục đang bật và trong lịch hiển thị).

// GET /api/content/hero-slides
export function getHeroSlides(): Promise<HeroSlide[]> {
	return apiGetOr('/content/hero-slides', HERO_SLIDES);
}

// GET /api/content/offers
export function getOffers(): Promise<Offer[]> {
	return apiGetOr('/content/offers', OFFERS);
}

// GET /api/content/services
export function getServiceFeatures(): Promise<ServiceFeature[]> {
	return apiGetOr('/content/services', SERVICE_FEATURES);
}

// Danh sách tiện ích phụ — cố định theo bộ icon của site.
export function getExtraServices(): Promise<ExtraService[]> {
	return respond(EXTRA_SERVICES, 0);
}

// GET /api/content/reviews
export function getReviews(): Promise<Review[]> {
	return apiGetOr('/content/reviews', REVIEWS);
}

// GET /api/content/gallery
export function getGallery(): Promise<GalleryImage[]> {
	return apiGetOr('/content/gallery', GALLERY);
}

// GET /api/site-images — ảnh banner đầu trang và các ảnh đơn lẻ
export function getSiteImages(): Promise<SiteImages> {
	return apiGetOr('/site-images', SITE_IMAGES);
}
