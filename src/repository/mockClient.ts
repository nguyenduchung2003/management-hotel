// Tầng mock dùng chung cho các repository. Khi có BE: thay phần thân hàm repository bằng
// lời gọi API (axios), giữ nguyên chữ ký hàm để UI không phải sửa.

export const MOCK_LATENCY_MS = 150;

export function respond<T>(value: T, ms = MOCK_LATENCY_MS): Promise<T> {
	return new Promise((resolve) => setTimeout(() => resolve(structuredClone(value)), ms));
}

export function fail(message: string, ms = MOCK_LATENCY_MS): Promise<never> {
	return new Promise((_, reject) => setTimeout(() => reject(new Error(message)), ms));
}

export function readStorage<T>(key: string, seed: T): T {
	if (typeof window === 'undefined') return structuredClone(seed);
	try {
		const raw = window.localStorage.getItem(key);
		if (raw) return JSON.parse(raw) as T;
		window.localStorage.setItem(key, JSON.stringify(seed));
	} catch {
		// localStorage có thể bị chặn (chế độ ẩn danh) — dùng dữ liệu seed.
	}
	return structuredClone(seed);
}

export function writeStorage<T>(key: string, value: T): void {
	if (typeof window === 'undefined') return;
	try {
		window.localStorage.setItem(key, JSON.stringify(value));
	} catch {
		// bỏ qua khi không ghi được
	}
}
