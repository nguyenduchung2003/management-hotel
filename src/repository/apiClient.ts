// Client gọi API (mock-api hiện tại, BE thật sau này). Dùng được ở cả server component và client component.

const PUBLIC_API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api';

// Trình duyệt gọi qua NEXT_PUBLIC_API_URL (có thể là đường dẫn tương đối "/api", được next.config chuyển tiếp tới API).
// Phía server cần URL tuyệt đối, đặt riêng bằng API_INTERNAL_URL (mặc định dùng lại NEXT_PUBLIC_API_URL).
export const API_URL = typeof window === 'undefined' ? (process.env.API_INTERNAL_URL ?? PUBLIC_API_URL) : PUBLIC_API_URL;

export class ApiError extends Error {
	status: number;

	constructor(status: number, message: string) {
		super(message);
		this.name = 'ApiError';
		this.status = status;
	}
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
	let response: Response;
	try {
		response = await fetch(`${API_URL}${path}`, {
			...init,
			headers: { 'Content-Type': 'application/json', ...init?.headers },
			cache: 'no-store',
		});
	} catch {
		throw new Error('Không kết nối được máy chủ đặt phòng. Vui lòng thử lại sau ít phút.');
	}

	const body = (await response.json().catch(() => null)) as { message?: string } | null;
	if (!response.ok) {
		throw new ApiError(response.status, body?.message ?? 'Có lỗi xảy ra. Vui lòng thử lại.');
	}
	return body as T;
}

export const apiGet = <T>(path: string) => request<T>(path);

export const apiPost = <T>(path: string, body: unknown) =>
	request<T>(path, { method: 'POST', body: JSON.stringify(body) });

/**
 * Đọc nội dung công khai (phòng, banner, ưu đãi…) do quản trị cập nhật. Không cache để thay đổi
 * hiện ngay. Nếu API không chạy (ví dụ lúc `next build`), dùng dữ liệu mặc định để site vẫn hiển thị.
 */
export async function apiGetOr<T>(path: string, fallback: T): Promise<T> {
	try {
		return await apiGet<T>(path);
	} catch (error) {
		if (error instanceof ApiError && error.status === 404) throw error;
		console.warn(`[fe] Không đọc được ${path} từ API — dùng dữ liệu mặc định.`);
		return structuredClone(fallback);
	}
}
