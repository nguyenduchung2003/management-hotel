/** 890000 → "890.000đ" (đúng định dạng thiết kế). */
export function formatVND(amount: number): string {
	return `${Math.round(amount).toLocaleString('vi-VN')}đ`;
}
