import type { Metadata } from 'next';
import { GuestDetailsForm } from '@/components/booking/GuestDetailsForm';
import { Stepper } from '@/components/booking/Stepper';
import { ButtonLink } from '@/components/ui/Button';
import { ROUTES } from '@/config/site';
import { getHomestayInfo } from '@/repository/homestayRepository';
import { getAddons } from '@/repository/reservationRepository';
import { getRatePlans, getRoomBySlug } from '@/repository/roomRepository';
import { parseStaySearch, stayToQuery } from '@/utils/stay';

export const metadata: Metadata = { title: 'Đặt phòng – Thông tin & thanh toán' };

export default async function GuestDetailsPage(props: PageProps<'/dat-phong/thong-tin'>) {
	const params = await props.searchParams;
	const stay = parseStaySearch(params);
	const roomSlug = typeof params.room === 'string' ? params.room : '';
	const ratePlanId = typeof params.rate === 'string' ? params.rate : '';

	const [room, ratePlans, addons, info] = await Promise.all([
		getRoomBySlug(roomSlug),
		getRatePlans(),
		getAddons(),
		getHomestayInfo(),
	]);
	const ratePlan = ratePlans.find((plan) => plan.id === ratePlanId);

	return (
		<>
			<Stepper current={2} />
			{room && ratePlan ? (
				<GuestDetailsForm stay={stay} room={room} ratePlan={ratePlan} addons={addons} info={info} />
			) : (
				<section className="container-site flex flex-col items-center gap-5 py-24 text-center">
					<h1 className="font-serif text-3xl text-forest">Chưa chọn phòng</h1>
					<p>Phòng hoặc gói giá bạn chọn không còn tồn tại. Vui lòng chọn lại.</p>
					<ButtonLink href={`${ROUTES.booking}?${stayToQuery(stay)}`}>Chọn phòng</ButtonLink>
				</section>
			)}
		</>
	);
}
