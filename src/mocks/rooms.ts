import type { Amenity, RatePlan, Room } from '@/types/homestay';
import { photo } from '@/utils/image';

export const AMENITIES: Amenity[] = [
	{ id: 'wifi', label: 'Wi-Fi tốc độ cao', icon: 'wifi' },
	{ id: 'air-conditioner', label: 'Điều hoà 2 chiều', icon: 'wind' },
	{ id: 'smart-tv', label: 'Smart TV 43 inch', icon: 'tv' },
	{ id: 'shower', label: 'Phòng tắm đứng', icon: 'bath' },
	{ id: 'bathtub', label: 'Bồn tắm nằm', icon: 'bath' },
	{ id: 'minibar', label: 'Minibar & ấm siêu tốc', icon: 'coffee' },
	{ id: 'safe', label: 'Két sắt điện tử', icon: 'shield' },
	{ id: 'toiletries', label: 'Đồ dùng tắm cao cấp', icon: 'sparkle' },
	{ id: 'cotton-linen', label: 'Chăn ga cotton 100%', icon: 'bed' },
	{ id: 'housekeeping', label: 'Dọn phòng hằng ngày', icon: 'clock' },
	{ id: 'breakfast', label: 'Bữa sáng miễn phí', icon: 'utensils' },
	{ id: 'balcony', label: 'Ban công riêng', icon: 'eye' },
	{ id: 'non-smoking', label: 'Phòng không hút thuốc', icon: 'ban' },
	{ id: 'work-desk', label: 'Bàn làm việc rộng', icon: 'grid' },
	{ id: 'skylight', label: 'Giếng trời', icon: 'sparkle' },
];

export const RATE_PLANS: RatePlan[] = [
	{
		id: 'flex-breakfast',
		name: 'Bao gồm bữa sáng',
		description: 'Huỷ miễn phí trước 3 ngày',
		priceFactor: 1,
		includesBreakfast: true,
		refundable: true,
		freeCancelDays: 3,
	},
	{
		id: 'non-refundable',
		name: 'Không hoàn huỷ',
		description: 'Tiết kiệm thêm 10% · Bao gồm bữa sáng',
		priceFactor: 0.9,
		includesBreakfast: true,
		refundable: false,
		freeCancelDays: null,
	},
];

const COMMON: Room['amenityIds'] = [
	'wifi',
	'air-conditioner',
	'smart-tv',
	'minibar',
	'toiletries',
	'cotton-linen',
	'housekeeping',
	'breakfast',
	'non-smoking',
];

const gallery = (key: string) =>
	[1, 2, 3, 4, 5].map((index) => photo(`hs-${key}-${index}`, 1400, 933));

export const ROOMS: Room[] = [
	{
		id: 'room-standard',
		slug: 'standard-double',
		name: 'Standard Double',
		category: 'standard',
		summary:
			'Phòng tiêu chuẩn ấm cúng, cửa sổ hướng phố, phù hợp cặp đôi hoặc khách công tác ngắn ngày.',
		description: [
			'Standard Double nằm ở tầng 2, cửa sổ lớn đón ánh sáng tự nhiên và nhìn ra con phố cổ yên bình vào buổi sáng.',
			'Nội thất gỗ sồi tối giản, đệm cao cấp và hệ thống cách âm giúp bạn nghỉ ngơi trọn vẹn sau một ngày khám phá Hà Nội.',
		],
		images: gallery('standard'),
		areaM2: 20,
		maxAdults: 2,
		maxChildren: 1,
		bedType: '1 giường đôi',
		view: 'Hướng phố',
		listPrice: 790000,
		basePrice: 690000,
		amenityIds: [...COMMON, 'shower', 'safe'],
		totalUnits: 3,
		featured: false,
	},
	{
		id: 'room-deluxe-balcony',
		slug: 'deluxe-balcony',
		name: 'Deluxe Balcony',
		category: 'deluxe',
		summary:
			'Ban công riêng nhìn xuống phố cổ, sàn gỗ, gạch bông và phòng tắm đứng – lựa chọn được yêu thích nhất.',
		description: [
			'Phòng Deluxe Balcony nằm trên tầng 3 của ngôi nhà ống cổ, với ban công riêng nhìn thẳng xuống con phố nhộn nhịp. Sàn gỗ, gạch bông thủ công và đèn mây tre đan tạo nên không gian ấm áp đậm chất Hà Nội.',
			'Phòng được trang bị đệm cao cấp, chăn ga cotton 100%, máy lọc không khí và hệ thống cách âm giúp bạn có giấc ngủ trọn vẹn giữa lòng phố cổ.',
		],
		images: gallery('deluxe'),
		areaM2: 28,
		maxAdults: 2,
		maxChildren: 1,
		bedType: '1 giường Queen',
		view: 'Ban công phố cổ',
		listPrice: 990000,
		basePrice: 890000,
		amenityIds: [...COMMON, 'shower', 'safe', 'balcony'],
		totalUnits: 3,
		featured: true,
	},
	{
		id: 'room-junior-suite',
		slug: 'junior-suite',
		name: 'Junior Suite',
		category: 'suite',
		summary:
			'Không gian rộng với khu tiếp khách riêng, bàn làm việc lớn và nội thất cổ điển thập niên 30.',
		description: [
			'Junior Suite mang tinh thần Đông Dương thập niên 30 với sofa nhung, tủ gỗ chạm khắc và cửa chớp xanh rêu nhìn ra phố Mã Mây.',
			'Khu tiếp khách tách biệt cùng bàn làm việc lớn phù hợp cho cả nghỉ dưỡng lẫn công tác dài ngày.',
		],
		images: gallery('junior'),
		areaM2: 35,
		maxAdults: 3,
		maxChildren: 1,
		bedType: 'King + sofa bed',
		view: 'Phố Mã Mây',
		listPrice: 1320000,
		basePrice: 1190000,
		amenityIds: [...COMMON, 'bathtub', 'safe', 'work-desk'],
		totalUnits: 2,
		featured: true,
	},
	{
		id: 'room-family-suite',
		slug: 'family-suite',
		name: 'Family Suite',
		category: 'family',
		summary:
			'Hai phòng ngủ thông nhau cùng phòng thay đồ lớn, lý tưởng cho gia đình hoặc nhóm bạn.',
		description: [
			'Family Suite gồm hai phòng ngủ thông nhau, một phòng giường King và một phòng hai giường đơn, chung phòng khách nhỏ.',
			'Phòng thay đồ rộng, bồn tắm nằm và góc chơi cho trẻ nhỏ giúp cả gia đình thoải mái như ở nhà.',
		],
		images: gallery('family'),
		areaM2: 48,
		maxAdults: 4,
		maxChildren: 2,
		bedType: '2 phòng ngủ',
		view: 'Hướng phố',
		listPrice: 1760000,
		basePrice: 1590000,
		amenityIds: [...COMMON, 'bathtub', 'safe', 'work-desk'],
		totalUnits: 2,
		featured: true,
	},
	{
		id: 'room-duplex-attic',
		slug: 'duplex-attic-suite',
		name: 'Duplex Attic Suite',
		category: 'duplex',
		summary:
			'Căn gác mái hai tầng với giếng trời, bồn tắm nằm và góc đọc sách riêng tư trên tầng áp mái.',
		description: [
			'Căn gác mái hai tầng là “viên ngọc ẩn” của homestay: tầng dưới là phòng khách và bồn tắm nằm, tầng trên là phòng ngủ dưới giếng trời.',
			'Góc đọc sách riêng tư cùng tủ sách về Hà Nội xưa — nơi lý tưởng cho kỳ nghỉ chậm rãi.',
		],
		images: gallery('duplex'),
		areaM2: 55,
		maxAdults: 4,
		maxChildren: 1,
		bedType: 'King + 2 đơn',
		view: 'Giếng trời',
		listPrice: 2090000,
		basePrice: 1890000,
		amenityIds: [...COMMON, 'bathtub', 'safe', 'skylight', 'work-desk'],
		totalUnits: 2,
		featured: false,
	},
];
