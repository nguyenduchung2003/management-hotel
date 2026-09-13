export function SiteFooter() {
	return (
		<footer className="mt-16 border-t border-gray-100 bg-gray-50">
			<div className="mx-auto max-w-6xl px-4 py-8 text-sm text-gray-500">
				<p className="font-semibold text-gray-700">QuanLyKhachSan</p>
				<p className="mt-1">
					Nền tảng đặt phòng khách sạn &amp; homestay — dữ liệu demo, chưa kết nối hệ
					thống thật.
				</p>
				<p className="mt-4 text-xs text-gray-400">
					© {new Date().getFullYear()} QuanLyKhachSan. Đây là bản dựng UI với dữ liệu mẫu.
				</p>
			</div>
		</footer>
	);
}
