import type { Metadata } from 'next';
import { SelectRoom } from '@/components/booking/SelectRoom';
import { Stepper } from '@/components/booking/Stepper';
import { BookingBar } from '@/components/sections/BookingBar';
import { getHomestayInfo } from '@/repository/homestayRepository';
import { parseStaySearch, stayToQuery } from '@/utils/stay';

export const metadata: Metadata = { title: 'Đặt phòng – Chọn phòng' };

export default async function BookingPage(props: PageProps<'/dat-phong'>) {
	const stay = parseStaySearch(await props.searchParams);
	const info = await getHomestayInfo();

	return (
		<>
			<Stepper current={1}>
				{/* key: khởi tạo lại form khi người dùng tìm với tham số mới */}
				<BookingBar key={stayToQuery(stay)} initial={stay} />
			</Stepper>
			<SelectRoom stay={stay} info={info} />
		</>
	);
}
