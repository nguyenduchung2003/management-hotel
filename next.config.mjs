/** @type {import('next').NextConfig} */
// Địa chỉ gốc của API (không có /api). Dùng để chuyển tiếp /api và /uploads, tránh lỗi mixed content khi site chạy HTTPS mà API chỉ có HTTP.
const API_ORIGIN = process.env.API_ORIGIN;

const nextConfig = {
	async rewrites() {
		if (!API_ORIGIN) return [];
		return [
			{ source: '/api/:path*', destination: `${API_ORIGIN}/api/:path*` },
			{ source: '/uploads/:path*', destination: `${API_ORIGIN}/uploads/:path*` },
		];
	},
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'picsum.photos',
			},
			{
				protocol: 'https',
				hostname: 'i.pravatar.cc',
			},
		],
	},
};

export default nextConfig;
