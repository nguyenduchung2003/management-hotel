export function formatCurrencyVND(amount: number): string {
	return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

export function formatDate(isoDate: string): string {
	const date = new Date(isoDate);
	return new Intl.DateTimeFormat('vi-VN', {
		day: '2-digit',
		month: '2-digit',
		year: 'numeric',
	}).format(date);
}

export function calcNights(checkIn: string, checkOut: string): number {
	const start = new Date(checkIn);
	const end = new Date(checkOut);
	const diffMs = end.getTime() - start.getTime();
	return Math.max(1, Math.round(diffMs / (1000 * 60 * 60 * 24)));
}

export function generateBookingCode(): string {
	const stamp = Date.now().toString(36).toUpperCase();
	const random = Math.random().toString(36).slice(2, 6).toUpperCase();
	return `HB${stamp}${random}`;
}
