'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { App } from 'antd';
import { useRouter } from 'next/navigation';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { ROUTES, SITE } from '@/config/site';
import { confirmPayment, getReservation } from '@/repository/reservationRepository';
import { formatVND } from '@/utils/money';
import { PAYMENT_METHOD_LABELS } from '@/utils/reservationLabels';

/**
 * Mô phỏng cổng thanh toán (VNPay / MoMo / thẻ) cho bản demo FE.
 * Khi có BE: BE tạo URL thanh toán thật và redirect, cổng gọi IPN về BE để xác nhận.
 */
export function MockPaymentGateway({ code }: { code: string }) {
	const router = useRouter();
	const queryClient = useQueryClient();
	const { message } = App.useApp();
	const { data: reservation, isPending } = useQuery({
		queryKey: ['reservation', code],
		queryFn: async () => (await getReservation(code)) ?? null,
	});

	const pay = useMutation({
		mutationFn: () => confirmPayment(code),
		onSuccess: (paid) => {
			// Cập nhật cache để trang xác nhận không hiện trạng thái "chưa thanh toán" cũ
			queryClient.setQueryData(['reservation', code], paid);
			router.replace(ROUTES.confirmation(code));
		},
		onError: (error) => message.error(error.message),
	});

	if (isPending) {
		return <div className="mx-auto my-24 size-10 animate-spin rounded-full border-2 border-line border-t-gold" />;
	}

	if (!reservation) {
		return (
			<section className="container-site flex flex-col items-center gap-5 py-24 text-center">
				<h1 className="font-serif text-3xl text-forest">Không tìm thấy đơn đặt phòng</h1>
				<ButtonLink href={ROUTES.booking}>Đặt phòng mới</ButtonLink>
			</section>
		);
	}

	if (reservation.paymentStatus === 'paid' || reservation.status !== 'pending_payment') {
		return (
			<section className="container-site flex flex-col items-center gap-5 py-24 text-center">
				<h1 className="font-serif text-3xl text-forest">Đơn này đã được xử lý</h1>
				<ButtonLink href={ROUTES.confirmation(code)}>Xem xác nhận đặt phòng</ButtonLink>
			</section>
		);
	}

	return (
		<section className="container-site flex justify-center py-16">
			<div className="w-full max-w-md border border-line bg-white shadow-[0_10px_40px_rgba(0,0,0,0.08)]">
				<div className="flex items-center justify-between bg-forest px-6 py-4 text-white">
					<span className="flex items-center gap-2 text-sm font-semibold">
						<Icon name="lock" />
						Cổng thanh toán
					</span>
					<span className="text-xs text-white/70">{PAYMENT_METHOD_LABELS[reservation.paymentMethod]}</span>
				</div>
				<div className="flex flex-col gap-5 p-6">
					<p className="flex items-start gap-2.5 bg-gold/10 px-4 py-3 text-xs leading-[1.6] text-gold-dark">
						<Icon name="info" className="mt-0.5 shrink-0" />
						Môi trường demo — không trừ tiền thật. Khi tích hợp BE, bước này là trang của VNPay / MoMo /
						cổng thẻ.
					</p>
					<dl className="flex flex-col gap-2.5 text-sm lining-nums">
						<div className="flex justify-between">
							<dt className="text-muted">Đơn vị nhận</dt>
							<dd className="font-medium text-ink">{SITE.name}</dd>
						</div>
						<div className="flex justify-between">
							<dt className="text-muted">Mã đơn hàng</dt>
							<dd className="font-medium text-ink">{reservation.code}</dd>
						</div>
						<div className="flex justify-between">
							<dt className="text-muted">Nội dung</dt>
							<dd className="font-medium text-ink">{reservation.roomName}</dd>
						</div>
					</dl>
					<div className="flex flex-col items-center gap-1 border-y border-line py-5">
						<span className="text-xs uppercase tracking-[0.12em] text-muted">Số tiền thanh toán</span>
						<span className="font-serif text-4xl font-bold text-gold lining-nums">
							{formatVND(reservation.quote.total)}
						</span>
					</div>
					{reservation.paymentMethod !== 'card' && (
						<div className="mx-auto flex size-40 items-center justify-center border border-line text-ink">
							<Icon name="qr" size={96} strokeWidth={1.2} />
						</div>
					)}
					<Button block onClick={() => pay.mutate()} disabled={pay.isPending}>
						{pay.isPending ? 'Đang xác nhận…' : 'Mô phỏng thanh toán thành công'}
					</Button>
					<Button block variant="outline-dark" onClick={() => router.back()} disabled={pay.isPending}>
						Huỷ & quay lại
					</Button>
				</div>
			</div>
		</section>
	);
}
