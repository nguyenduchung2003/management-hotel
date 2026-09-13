'use client';

import { Tag } from 'antd';
import type { BookingStatus } from '@/types/booking';

const STATUS_CONFIG: Record<BookingStatus, { label: string; color: string }> = {
	pending: { label: 'Chờ xác nhận', color: 'gold' },
	confirmed: { label: 'Đã xác nhận', color: 'blue' },
	completed: { label: 'Đã hoàn thành', color: 'green' },
	cancelled: { label: 'Đã huỷ', color: 'red' },
};

export function StatusBadge({ status }: { status: BookingStatus }) {
	const config = STATUS_CONFIG[status];
	return <Tag color={config.color}>{config.label}</Tag>;
}
