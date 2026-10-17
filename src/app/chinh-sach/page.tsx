import type { Metadata } from 'next';
import { getHomestayInfo } from '@/repository/homestayRepository';

export const metadata: Metadata = { title: 'Chính sách & điều khoản' };

// Nội dung là BẢN NHÁP — cần chủ homestay/pháp chế rà soát trước khi go-live (đặc biệt mục NĐ 13/2023).
export default async function PolicyPage() {
	const info = await getHomestayInfo();

	const sections = [
		{
			id: 'dat-phong',
			title: 'Đặt phòng & thanh toán',
			items: [
				'Giá hiển thị trên website tính theo phòng/đêm, đã bao gồm thuế và phí dịch vụ.',
				'Đặt phòng được xác nhận khi bạn nhận được email xác nhận có mã đặt phòng.',
				'Gói “Không hoàn huỷ” yêu cầu thanh toán trước toàn bộ khi đặt.',
				`Nhận phòng từ ${info.checkInTime}, trả phòng trước ${info.checkOutTime}. Vui lòng xuất trình CCCD/hộ chiếu khi nhận phòng.`,
			],
		},
		{
			id: 'huy-phong',
			title: 'Huỷ & thay đổi đặt phòng',
			items: [
				'Gói “Bao gồm bữa sáng”: huỷ miễn phí trước 3 ngày so với ngày nhận phòng; huỷ muộn hơn hoặc không đến tính phí 1 đêm đầu.',
				'Gói “Không hoàn huỷ”: không hỗ trợ huỷ, thay đổi ngày hoặc hoàn tiền.',
				'Bạn có thể tự huỷ tại trang “Tra cứu đặt phòng” hoặc liên hệ lễ tân.',
				'Tiền hoàn (nếu có) được trả về phương thức thanh toán ban đầu trong 5–10 ngày làm việc.',
			],
		},
		{
			id: 'bao-mat',
			title: 'Bảo mật dữ liệu cá nhân',
			items: [
				'Chúng tôi thu thập họ tên, email, số điện thoại, quốc gia và yêu cầu đặc biệt chỉ để xử lý đặt phòng, liên hệ và chăm sóc khách hàng.',
				'Việc xử lý dữ liệu cá nhân tuân thủ Nghị định 13/2023/NĐ-CP; chúng tôi chỉ xử lý khi có sự đồng ý của bạn.',
				'Website không lưu thông tin thẻ thanh toán — giao dịch thẻ được xử lý trực tiếp tại cổng thanh toán đạt chuẩn PCI DSS.',
				'Thông tin lưu trú được khai báo tạm trú với cơ quan công an theo quy định pháp luật.',
				`Bạn có quyền yêu cầu xem, chỉnh sửa hoặc xoá dữ liệu cá nhân bằng cách liên hệ ${info.email}.`,
			],
		},
	];

	return (
		<section className="container-site flex max-w-[880px]! flex-col gap-12 py-14 lg:py-20">
			<header className="flex flex-col gap-3">
				<p className="eyebrow">Điều khoản</p>
				<h1 className="font-serif text-4xl text-forest">Chính sách & điều khoản</h1>
			</header>
			{sections.map((section) => (
				<article key={section.id} id={section.id} className="flex scroll-mt-32 flex-col gap-4">
					<h2 className="font-serif text-[26px] text-forest">{section.title}</h2>
					<ul className="flex list-disc flex-col gap-2.5 pl-5 text-[15px] leading-[1.7] marker:text-gold">
						{section.items.map((item) => (
							<li key={item} className="lining-nums">
								{item}
							</li>
						))}
					</ul>
				</article>
			))}
		</section>
	);
}
