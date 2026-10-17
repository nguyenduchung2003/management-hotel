import type { Metadata } from 'next';
import { ManageBooking } from '@/components/booking/ManageBooking';
import { getHomestayInfo } from '@/repository/homestayRepository';

export const metadata: Metadata = { title: 'Tra cứu đặt phòng' };

export default async function ManageBookingPage() {
	const info = await getHomestayInfo();
	return <ManageBooking info={info} />;
}
