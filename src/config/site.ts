export const SITE = {
	name: 'Tên Homestay',
	monogram: 'H',
	tagline: 'Boutique Homestay · Hà Nội',
	description:
		'Homestay boutique giữa lòng phố cổ Hà Nội — 12 phòng phong cách Đông Dương, đặt trực tiếp để nhận giá tốt nhất.',
};

export const ROUTES = {
	home: '/',
	rooms: '/phong',
	room: (slug: string) => `/phong/${slug}`,
	booking: '/dat-phong',
	bookingDetails: '/dat-phong/thong-tin',
	payment: (code: string) => `/dat-phong/thanh-toan/${code}`,
	confirmation: (code: string) => `/dat-phong/xac-nhan/${code}`,
	offers: '/uu-dai',
	services: '/dich-vu',
	gallery: '/thu-vien-anh',
	about: '/gioi-thieu',
	contact: '/lien-he',
	manageBooking: '/tra-cuu-dat-phong',
	policy: '/chinh-sach',
} as const;

export const NAV_ITEMS = [
	{ label: 'Phòng & Suite', href: ROUTES.rooms },
	{ label: 'Ưu đãi', href: ROUTES.offers },
	{ label: 'Ẩm thực & Dịch vụ', href: ROUTES.services },
	{ label: 'Thư viện ảnh', href: ROUTES.gallery },
	{ label: 'Giới thiệu', href: ROUTES.about },
	{ label: 'Liên hệ', href: ROUTES.contact },
];

/** Các trang có ảnh banner phía trên — header hiển thị trong suốt đè lên banner. */
export const HERO_ROUTES: string[] = [
	ROUTES.home,
	ROUTES.rooms,
	ROUTES.offers,
	ROUTES.services,
	ROUTES.gallery,
	ROUTES.about,
	ROUTES.contact,
];
