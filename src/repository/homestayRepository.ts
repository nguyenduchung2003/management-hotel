import {
	AWARDS,
	CORE_VALUES,
	FAQS,
	HOMESTAY_INFO,
	STATS,
	TRAVEL_DIRECTIONS,
} from '@/mocks/homestay';
import { apiGetOr } from '@/repository/apiClient';
import { respond } from '@/repository/mockClient';
import type { Award, CoreValue, Faq, HomestayInfo, Stat, TravelDirection } from '@/types/homestay';

// GET /api/homestay — thông tin liên hệ, giờ nhận/trả phòng (quản trị sửa trong Cài đặt)
export function getHomestayInfo(): Promise<HomestayInfo> {
	return apiGetOr('/homestay', HOMESTAY_INFO);
}

// GET /api/faqs
export function getFaqs(): Promise<Faq[]> {
	return respond(FAQS);
}

// GET /api/about (awards, values, stats)
export function getAboutContent(): Promise<{ awards: Award[]; values: CoreValue[]; stats: Stat[] }> {
	return respond({ awards: AWARDS, values: CORE_VALUES, stats: STATS });
}

// GET /api/directions
export function getTravelDirections(): Promise<TravelDirection[]> {
	return respond(TRAVEL_DIRECTIONS);
}
