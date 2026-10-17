import { ButtonLink } from '@/components/ui/Button';
import { ROUTES } from '@/config/site';

export default function NotFound() {
	return (
		<section className="container-site flex min-h-[60vh] flex-col items-center justify-center gap-5 py-24 text-center">
			<p className="eyebrow">Lỗi 404</p>
			<h1 className="font-serif text-4xl text-forest md:text-5xl">Không tìm thấy trang</h1>
			<p className="max-w-md text-[15px]">
				Trang bạn truy cập không tồn tại hoặc đã được chuyển sang địa chỉ khác.
			</p>
			<div className="flex flex-wrap justify-center gap-3">
				<ButtonLink href="/">Về trang chủ</ButtonLink>
				<ButtonLink href={ROUTES.rooms} variant="outline-dark">
					Xem phòng
				</ButtonLink>
			</div>
		</section>
	);
}
