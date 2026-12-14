// Dữ liệu mặc định khi không gọi được API (nguồn thật: mock-api/data/db.json, quản trị sửa trong fe_admin).
import { ROUTES } from '@/config/site';
import type {
	ExtraService,
	GalleryImage,
	HeroSlide,
	Offer,
	Review,
	ServiceFeature,
	SiteImages,
} from '@/types/homestay';
import { photo } from '@/utils/image';

export const HERO_SLIDES: HeroSlide[] = [
	{
		id: 'welcome',
		eyebrow: "Travellers' Choice 2026 · Top homestay Hà Nội",
		title: 'Chốn bình yên giữa lòng phố cổ',
		description:
			'Homestay boutique với 12 phòng mang đậm nét Hà Nội xưa, chỉ 5 phút đi bộ tới Hồ Hoàn Kiếm.',
		image: photo('hs-hero-1', 1920, 1080),
		cta: { label: 'Khám phá ngay', href: ROUTES.rooms },
	},
	{
		id: 'dining',
		eyebrow: 'Ẩm thực',
		title: 'Bữa sáng đậm vị Hà Nội',
		description: 'Phở bò, bún chả, bánh cuốn và cà phê trứng phục vụ mỗi sáng tại nhà hàng Hương Phố.',
		image: photo('hs-hero-2', 1920, 1080),
		cta: { label: 'Xem thực đơn', href: ROUTES.services },
	},
	{
		id: 'rooftop',
		eyebrow: 'Rooftop Café',
		title: 'Hoàng hôn trên sân thượng',
		description: 'Ngắm cầu Long Biên và mái ngói phố cổ cùng ly cà phê muối mát lạnh.',
		image: photo('hs-hero-3', 1920, 1080),
		cta: { label: 'Tìm hiểu thêm', href: ROUTES.services },
	},
];

export const OFFERS: Offer[] = [
	{
		id: 'offer-old-quarter',
		slug: 'goi-trai-nghiem-pho-co',
		title: 'Gói trải nghiệm phố cổ',
		description: '2 đêm nghỉ, bữa sáng, tour xích lô phố cổ và set trà chiều cho 2 người.',
		terms: [
			'Áp dụng cho phòng Deluxe Balcony trở lên',
			'Tour xích lô 45 phút, khởi hành 16:00',
			'Không áp dụng dịp Tết Nguyên đán',
		],
		image: photo('hs-offer-1', 800, 540),
		badge: 'HOT',
		price: 2490000,
		priceUnit: '/ 2 khách',
		category: 'package',
		promoCode: 'PHOCO',
		validUntil: '2027-03-31',
	},
	{
		id: 'offer-early-bird',
		slug: 'uu-dai-dat-som',
		title: 'Ưu đãi đặt sớm',
		description: 'Đặt trước 30 ngày giảm ngay 10% và miễn phí nhận phòng sớm.',
		terms: ['Đặt trước tối thiểu 30 ngày', 'Áp dụng mọi hạng phòng', 'Nhận phòng sớm tuỳ tình trạng phòng'],
		image: photo('hs-offer-2', 800, 540),
		badge: '-10%',
		price: 801000,
		priceUnit: '/ đêm',
		category: 'seasonal',
		promoCode: 'DATSOM',
		validUntil: '2027-06-30',
	},
	{
		id: 'offer-long-stay',
		slug: 'luu-tru-dai-ngay',
		title: 'Lưu trú dài ngày',
		description: 'Từ 5 đêm giảm 15%, miễn phí giặt là và đưa đón sân bay một chiều.',
		terms: ['Lưu trú tối thiểu 5 đêm liên tiếp', 'Giặt là tối đa 3kg/ngày', 'Đưa đón sân bay 1 chiều'],
		image: photo('hs-offer-3', 800, 540),
		badge: '-15%',
		price: 757000,
		priceUnit: '/ đêm',
		category: 'long-stay',
		promoCode: 'DAINGAY',
		validUntil: '2027-12-31',
	},
	{
		id: 'offer-honeymoon',
		slug: 'goi-trang-mat',
		title: 'Gói trăng mật',
		description: 'Trang trí phòng, bánh kem, rượu vang và bữa tối lãng mạn trên sân thượng.',
		terms: ['Áp dụng Junior Suite & Duplex Attic Suite', 'Báo trước 48 giờ để chuẩn bị'],
		image: photo('hs-offer-4', 800, 540),
		badge: 'COUPLE',
		price: 3290000,
		priceUnit: '/ 2 đêm',
		category: 'couple',
		validUntil: '2027-12-31',
	},
	{
		id: 'offer-last-minute',
		slug: 'dat-phut-chot',
		title: 'Đặt phút chót',
		description: 'Giảm 100.000đ cho đặt phòng trong vòng 48 giờ trước ngày nhận phòng.',
		terms: ['Đặt trong vòng 48 giờ trước ngày nhận phòng', 'Không cộng dồn ưu đãi khác'],
		image: photo('hs-offer-5', 800, 540),
		badge: '-100K',
		price: 790000,
		priceUnit: '/ đêm',
		category: 'seasonal',
		promoCode: 'CHOTNHANH',
		validUntil: '2027-12-31',
	},
	{
		id: 'offer-tet',
		slug: 'tet-sum-vay-2027',
		title: 'Tết sum vầy 2027',
		description: 'Mâm cỗ Tết truyền thống, lì xì may mắn và tour chợ hoa phố cổ.',
		terms: ['Áp dụng 26/01 – 05/02/2027', 'Lưu trú tối thiểu 2 đêm'],
		image: photo('hs-offer-6', 800, 540),
		badge: 'TẾT',
		price: 1590000,
		priceUnit: '/ đêm',
		category: 'seasonal',
		validUntil: '2027-02-05',
	},
];

export const SERVICE_FEATURES: ServiceFeature[] = [
	{
		id: 'restaurant',
		slug: 'nha-hang',
		eyebrow: 'Ẩm thực',
		name: 'Nhà hàng Hương Phố',
		teaser: 'Bữa sáng gọi món với phở, bún chả, bánh cuốn và cà phê trứng.',
		description:
			'Thực đơn bữa sáng gọi món với phở bò, bún chả, bánh cuốn, xôi xéo và cà phê trứng. Buổi tối phục vụ set menu Hà Nội truyền thống.',
		image: photo('hs-service-restaurant', 1200, 920),
		info: [
			{ icon: 'clock', label: '06:30 – 22:00 hằng ngày' },
			{ icon: 'pin', label: 'Tầng 1' },
			{ icon: 'users', label: 'Sức chứa 30 khách' },
		],
		primaryCta: 'Đặt bàn',
	},
	{
		id: 'rooftop',
		slug: 'rooftop-cafe',
		eyebrow: 'Cà phê & Bar',
		name: 'Rooftop Café',
		teaser: 'Ngắm hoàng hôn phố cổ và cầu Long Biên với ly cocktail mát lạnh.',
		description:
			'Ngắm hoàng hôn phố cổ và cầu Long Biên với ly cà phê muối hay cocktail đặc trưng từ bartender của chúng tôi.',
		image: photo('hs-service-rooftop', 1200, 920),
		info: [
			{ icon: 'clock', label: '15:00 – 23:00' },
			{ icon: 'pin', label: 'Tầng 6 – Sân thượng' },
			{ icon: 'music', label: 'Nhạc acoustic tối thứ 6 & thứ 7' },
		],
		primaryCta: 'Đặt chỗ',
	},
	{
		id: 'spa',
		slug: 'lotus-spa',
		eyebrow: 'Spa & Massage',
		name: 'Lotus Spa',
		teaser: 'Liệu pháp thảo dược Việt giúp thư giãn sau một ngày khám phá.',
		description:
			'Massage thảo dược Việt, ngâm chân lá thuốc người Dao và chăm sóc da mặt giúp bạn tái tạo năng lượng.',
		image: photo('hs-service-spa', 1200, 920),
		info: [
			{ icon: 'clock', label: '09:00 – 22:00' },
			{ icon: 'pin', label: 'Tầng 2' },
			{ icon: 'gift', label: 'Giảm 20% cho khách lưu trú' },
		],
		primaryCta: 'Đặt lịch',
	},
	{
		id: 'transfer',
		slug: 'dua-don-tour',
		eyebrow: 'Di chuyển & Tour',
		name: 'Đưa đón & Tour',
		teaser: 'Xe riêng đón tận sân bay Nội Bài, có biển tên và nước uống.',
		description:
			'Xe riêng đón tiễn sân bay Nội Bài, tour ghép và tour riêng đi Hạ Long, Ninh Bình, Sa Pa với hướng dẫn viên giàu kinh nghiệm.',
		image: photo('hs-service-transfer', 1200, 920),
		info: [
			{ icon: 'car', label: 'Đưa đón 24/7' },
			{ icon: 'pin', label: 'Đón tận sảnh sân bay' },
			{ icon: 'shield', label: 'Bảo hiểm du lịch trọn gói' },
		],
		primaryCta: 'Gửi yêu cầu',
	},
];

export const EXTRA_SERVICES: ExtraService[] = [
	{ icon: 'shirt', label: 'Giặt là' },
	{ icon: 'bike', label: 'Thuê xe máy' },
	{ icon: 'bag', label: 'Gửi hành lý' },
	{ icon: 'ticket', label: 'Đặt vé tàu, xe' },
	{ icon: 'card', label: 'Đổi ngoại tệ' },
	{ icon: 'moon', label: 'Tour đêm phố cổ' },
	{ icon: 'wifi', label: 'Wi-Fi miễn phí' },
	{ icon: 'phone', label: 'Lễ tân 24/7' },
];

export const REVIEWS: Review[] = [
	{
		id: 'rv-1',
		author: '@magiva',
		content: 'Nếu có 6 sao tôi sẽ chấm 6. Chúng tôi thực sự yêu homestay này.',
		rating: 5,
		source: 'TripAdvisor',
		image: photo('hs-review-1', 600, 800),
	},
	{
		id: 'rv-2',
		author: '@kylie.travel',
		content: 'Kỳ nghỉ khó quên! Vượt xa mọi mong đợi của cả gia đình.',
		rating: 5,
		source: 'Instagram',
		image: photo('hs-review-2', 600, 800),
	},
	{
		id: 'rv-3',
		author: '@yena_ye',
		content: 'Nhân viên siêu thân thiện và nhiệt tình. Nhất định sẽ quay lại.',
		rating: 5,
		source: 'Google',
		image: photo('hs-review-3', 600, 800),
	},
	{
		id: 'rv-4',
		author: '@christy990',
		content: 'Bất ngờ với chiếc bánh sinh nhật nhỏ xinh homestay chuẩn bị.',
		rating: 5,
		source: 'Booking.com',
		image: photo('hs-review-4', 600, 800),
	},
];

const galleryItem = (
	id: string,
	caption: string,
	category: GalleryImage['category'],
	orientation: GalleryImage['orientation'],
): GalleryImage => {
	const size = { portrait: [800, 1100], landscape: [1200, 800], square: [1000, 1000] }[orientation];
	return { id, caption, category, orientation, src: photo(`hs-gallery-${id}`, size[0], size[1]) };
};

export const GALLERY: GalleryImage[] = [
	galleryItem('facade', 'Mặt tiền homestay', 'common', 'portrait'),
	galleryItem('deluxe', 'Deluxe Balcony', 'rooms', 'landscape'),
	galleryItem('breakfast', 'Bữa sáng Hương Phố', 'dining', 'square'),
	galleryItem('lobby', 'Sảnh lễ tân', 'common', 'landscape'),
	galleryItem('balcony', 'Ban công nhìn phố', 'rooms', 'square'),
	galleryItem('junior', 'Junior Suite', 'rooms', 'portrait'),
	galleryItem('rooftop', 'Rooftop Café', 'dining', 'landscape'),
	galleryItem('ma-may', 'Phố Mã Mây', 'old-quarter', 'portrait'),
	galleryItem('family', 'Family Suite', 'rooms', 'landscape'),
	galleryItem('spa', 'Lotus Spa', 'spa', 'portrait'),
	galleryItem('duplex', 'Duplex Attic Suite', 'rooms', 'square'),
	galleryItem('hoan-kiem', 'Hồ Hoàn Kiếm', 'old-quarter', 'landscape'),
	galleryItem('coffee', 'Cà phê trứng', 'dining', 'portrait'),
	galleryItem('spa-room', 'Phòng trị liệu', 'spa', 'landscape'),
	galleryItem('night-market', 'Chợ đêm phố cổ', 'old-quarter', 'square'),
];

export const SITE_IMAGES: SiteImages = {
	homeFacade: photo('hs-facade', 720, 1080),
	homeInterior: photo('hs-interior', 432, 600),
	homeTourBanner: photo('hs-tour-banner', 2400, 640),
	roomsHero: photo('hs-rooms-hero', 1920, 1040),
	offersHero: photo('hs-offers-hero', 1920, 1040),
	servicesHero: photo('hs-services-hero', 1920, 1040),
	galleryHero: photo('hs-gallery-hero', 1920, 1040),
	galleryVideoCover: photo('hs-video-cover', 2400, 1120),
	aboutHero: photo('hs-about-hero', 1920, 1040),
	aboutOldHouse: photo('hs-old-house', 680, 1080),
	aboutHost: photo('hs-host', 480, 560),
	contactHero: photo('hs-contact-hero', 1920, 1040),
	bestPricePopup: photo('hs-popup', 960, 400),
};
