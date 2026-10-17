import { SITE } from '@/config/site';
import type { Award, CoreValue, Faq, HomestayInfo, Stat, TravelDirection } from '@/types/homestay';

export const HOMESTAY_INFO: HomestayInfo = {
	name: SITE.name,
	tagline: SITE.tagline,
	intro: 'Khai trương năm 2018, Tên Homestay là ngôi nhà ống cổ được cải tạo tinh tế ngay trung tâm phố cổ Hà Nội. 12 phòng nghỉ mang phong cách Đông Dương, kết hợp tiện nghi hiện đại và sự hiếu khách chân thành.',
	address: '12 Phố Cổ, phường Hoàn Kiếm, Hà Nội',
	phone: '+84 900 000 000',
	phoneHref: 'tel:+84900000000',
	zaloHref: 'https://zalo.me/84900000000',
	email: 'booking@tenhomestay.vn',
	checkInTime: '14:00',
	checkOutTime: '12:00',
	foundedYear: 2018,
	roomCount: 12,
	rating: 4.9,
	reviewCount: 1200,
	guestsServed: '15.000+',
	mapQuery: 'Hồ Hoàn Kiếm, Hà Nội',
	social: { facebook: '#', instagram: '#', youtube: '#' },
};

export const FAQS: Faq[] = [
	{
		id: 'parking',
		question: 'Homestay có chỗ để xe máy / ô tô không?',
		answer: 'Có chỗ gửi xe máy miễn phí ngay tại homestay. Ô tô vui lòng gửi tại bãi đỗ cách 200m, lễ tân sẽ hướng dẫn chi tiết.',
	},
	{
		id: 'early-check-in',
		question: 'Tôi có thể nhận phòng sớm không?',
		answer: 'Nhận phòng tiêu chuẩn từ 14:00. Khách đặt trực tiếp được nhận phòng sớm miễn phí nếu phòng sẵn sàng; bạn có thể gửi hành lý miễn phí tại lễ tân.',
	},
	{
		id: 'tour',
		question: 'Homestay có hỗ trợ đặt tour và vé tàu xe không?',
		answer: 'Có. Chúng tôi hỗ trợ đặt tour Hạ Long, Ninh Bình, Sa Pa, vé tàu, xe khách và xe đưa đón sân bay với giá ưu đãi cho khách lưu trú.',
	},
	{
		id: 'cancellation',
		question: 'Chính sách huỷ phòng như thế nào?',
		answer: 'Gói “Bao gồm bữa sáng” được huỷ miễn phí trước 3 ngày so với ngày nhận phòng. Gói “Không hoàn huỷ” không hỗ trợ huỷ hoặc thay đổi.',
	},
];

export const AWARDS: Award[] = [
	{ platform: 'Booking.com', score: '9.6', label: 'Traveller Review Award 2026' },
	{ platform: 'Agoda', score: '9.4', label: 'Gold Circle Award 2025' },
	{ platform: 'TripAdvisor', score: '5.0', label: "Travellers' Choice 2026" },
	{ platform: 'Google', score: '4.9', label: '1.200+ đánh giá' },
];

export const CORE_VALUES: CoreValue[] = [
	{
		icon: 'home',
		title: 'Hồn Hà Nội',
		description: 'Kiến trúc, ẩm thực và câu chuyện địa phương được gìn giữ trong từng chi tiết.',
	},
	{
		icon: 'heart',
		title: 'Tận tâm như người nhà',
		description: 'Chủ nhà và đội ngũ luôn sẵn sàng hỗ trợ, tư vấn lịch trình 24/7.',
	},
	{
		icon: 'leaf',
		title: 'Du lịch bền vững',
		description: 'Hạn chế nhựa dùng một lần, ưu tiên nguyên liệu và sản phẩm địa phương.',
	},
];

export const STATS: Stat[] = [
	{ value: '2018', label: 'Năm thành lập' },
	{ value: '12', label: 'Phòng & Suite' },
	{ value: '4.9/5', label: 'Điểm đánh giá trung bình' },
	{ value: '15.000+', label: 'Lượt khách đã phục vụ' },
];

export const TRAVEL_DIRECTIONS: TravelDirection[] = [
	{
		icon: 'plane',
		from: 'Từ sân bay Nội Bài',
		detail: '45 phút · Taxi khoảng 350.000đ hoặc đặt xe đưa đón của homestay.',
	},
	{ icon: 'train', from: 'Từ ga Hà Nội', detail: '10 phút · Taxi / Grab khoảng 50.000đ.' },
	{ icon: 'bus', from: 'Từ bến xe Mỹ Đình', detail: '25 phút · Taxi / Grab khoảng 120.000đ.' },
];
