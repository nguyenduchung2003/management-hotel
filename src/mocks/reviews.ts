import type { Review } from '@/types/property';

function avatar(seed: string): string {
	return `https://i.pravatar.cc/150?u=${seed}`;
}

export const REVIEWS: Review[] = [
	{
		id: 'rv1',
		propertyId: 'p1',
		guestName: 'Minh Anh',
		avatar: avatar('minh-anh'),
		rating: 5,
		comment:
			'Không gian yên tĩnh, view đồi thông tuyệt đẹp vào buổi sáng. Chủ nhà rất nhiệt tình.',
		createdAt: '2026-06-12',
	},
	{
		id: 'rv2',
		propertyId: 'p1',
		guestName: 'Quốc Bảo',
		avatar: avatar('quoc-bao'),
		rating: 4,
		comment: 'Phòng sạch sẽ, giá hợp lý, chỉ hơi xa trung tâm một chút.',
		createdAt: '2026-05-02',
	},
	{
		id: 'rv3',
		propertyId: 'p2',
		guestName: 'Thu Trang',
		avatar: avatar('thu-trang'),
		rating: 5,
		comment: 'Vị trí gần phố cổ, đạp xe ra chỉ 5 phút. Bữa sáng rất ngon!',
		createdAt: '2026-04-20',
	},
	{
		id: 'rv4',
		propertyId: 'p2',
		guestName: 'Hoàng Long',
		avatar: avatar('hoang-long'),
		rating: 5,
		comment: 'Sẽ quay lại lần nữa, hồ bơi sạch và mát.',
		createdAt: '2026-03-15',
	},
	{
		id: 'rv5',
		propertyId: 'p3',
		guestName: 'Ngọc Diễm',
		avatar: avatar('ngoc-diem'),
		rating: 4,
		comment: 'Vị trí trung tâm, tiện đi bộ ăn uống buổi tối.',
		createdAt: '2026-06-01',
	},
	{
		id: 'rv6',
		propertyId: 'p4',
		guestName: 'Anh Tuấn',
		avatar: avatar('anh-tuan'),
		rating: 5,
		comment: 'Hồ bơi trên sân thượng cực đẹp, nhân viên chuyên nghiệp.',
		createdAt: '2026-05-28',
	},
	{
		id: 'rv7',
		propertyId: 'p5',
		guestName: 'Bích Ngọc',
		avatar: avatar('bich-ngoc'),
		rating: 5,
		comment: 'Bungalow view biển đúng như hình, hoàng hôn tuyệt đẹp.',
		createdAt: '2026-06-18',
	},
	{
		id: 'rv8',
		propertyId: 'p6',
		guestName: 'Việt Hùng',
		avatar: avatar('viet-hung'),
		rating: 5,
		comment: 'Trải nghiệm văn hoá bản địa rất đáng nhớ, đồ ăn ngon.',
		createdAt: '2026-04-09',
	},
	{
		id: 'rv9',
		propertyId: 'p7',
		guestName: 'Lan Phương',
		avatar: avatar('lan-phuong'),
		rating: 4,
		comment: 'Gần biển, phòng ocean view đáng tiền.',
		createdAt: '2026-05-11',
	},
	{
		id: 'rv10',
		propertyId: 'p8',
		guestName: 'Đức Thịnh',
		avatar: avatar('duc-thinh'),
		rating: 4,
		comment: 'Giá tốt cho chuyến đi cuối tuần, chủ nhà dễ thương.',
		createdAt: '2026-03-30',
	},
];
