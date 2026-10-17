import type { Metadata } from 'next';
import { ReservationConfirmation } from '@/components/booking/ReservationConfirmation';
import { Stepper } from '@/components/booking/Stepper';
import { getHomestayInfo } from '@/repository/homestayRepository';

export const metadata: Metadata = { title: 'Xác nhận đặt phòng', robots: { index: false } };

export default async function ConfirmationPage(props: PageProps<'/dat-phong/xac-nhan/[code]'>) {
	const { code } = await props.params;
	const info = await getHomestayInfo();

	return (
		<>
			<Stepper current={4} />
			<ReservationConfirmation code={decodeURIComponent(code)} info={info} />
		</>
	);
}
