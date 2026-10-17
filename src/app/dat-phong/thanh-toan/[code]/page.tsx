import type { Metadata } from 'next';
import { MockPaymentGateway } from '@/components/booking/MockPaymentGateway';
import { Stepper } from '@/components/booking/Stepper';

export const metadata: Metadata = { title: 'Thanh toán', robots: { index: false } };

export default async function PaymentPage(props: PageProps<'/dat-phong/thanh-toan/[code]'>) {
	const { code } = await props.params;

	return (
		<>
			<Stepper current={2} />
			<MockPaymentGateway code={decodeURIComponent(code)} />
		</>
	);
}
