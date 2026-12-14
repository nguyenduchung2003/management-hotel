import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { RoomList } from '@/components/rooms/RoomList';
import { BookingBar } from '@/components/sections/BookingBar';
import { CtaBand } from '@/components/sections/CtaBand';
import { getHomestayInfo } from '@/repository/homestayRepository';
import { getAmenities, getRooms } from '@/repository/roomRepository';
import { getSiteImages } from '@/repository/contentRepository';

export const metadata: Metadata = {
	title: 'Phòng & Suite',
	description: '12 phòng nghỉ phong cách Đông Dương giữa lòng phố cổ Hà Nội.',
};

export default async function RoomsPage() {
	const [info, rooms, amenities, images] = await Promise.all([getHomestayInfo(), getRooms(), getAmenities(), getSiteImages()]);

	return (
		<>
			<PageHero
				title="Phòng & Suite"
				subtitle={`${info.roomCount} phòng nghỉ phong cách Đông Dương – mỗi phòng là một câu chuyện riêng về Hà Nội xưa.`}
				image={images.roomsHero}
			/>
			<div className="container-site relative z-10 -mt-12">
				<BookingBar />
			</div>
			<section className="container-site py-16 lg:py-20">
				<RoomList rooms={rooms} amenities={amenities} />
			</section>
			<CtaBand
				title="Cần tư vấn chọn phòng?"
				description="Đội ngũ của chúng tôi luôn sẵn sàng hỗ trợ 24/7 qua điện thoại và Zalo."
				info={info}
			/>
		</>
	);
}
