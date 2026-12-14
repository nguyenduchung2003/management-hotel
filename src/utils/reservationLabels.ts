import type { PaymentMethod, PaymentStatus, ReservationStatus } from '@/types/reservation';

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
	card: 'Thẻ tín dụng / ghi nợ',
	vnpay: 'QR Code / VNPay',
	momo: 'Ví MoMo',
	pay_at_property: 'Thanh toán tại homestay',
};

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
	unpaid: 'Chưa thanh toán',
	paid: 'Đã thanh toán',
	refunded: 'Đã hoàn tiền',
};

export const STATUS_LABELS: Record<ReservationStatus, { label: string; className: string }> = {
	pending_payment: { label: 'Chờ thanh toán', className: 'bg-gold/12 text-gold-dark' },
	confirmed: { label: 'Đã xác nhận', className: 'bg-success/10 text-success' },
	checked_in: { label: 'Đang lưu trú', className: 'bg-success/10 text-success' },
	checked_out: { label: 'Đã trả phòng', className: 'bg-mist text-body' },
	cancelled: { label: 'Đã huỷ', className: 'bg-danger/10 text-danger' },
	no_show: { label: 'Không đến', className: 'bg-danger/10 text-danger' },
};
