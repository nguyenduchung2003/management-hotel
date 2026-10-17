import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { OffersGrid } from '@/components/offers/OffersGrid';
import { ButtonLink } from '@/components/ui/Button';
import { Icon, type IconName } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ROUTES } from '@/config/site';
import { getOffers } from '@/repository/contentRepository';
import { photo } from '@/utils/image';

export const metadata: Metadata = {
	title: 'Ưu đãi đặc biệt',
	description: 'Đặt trực tiếp để nhận giá tốt nhất cùng nhiều quyền lợi độc quyền.',
};

const BENEFITS: { icon: IconName; title: string; description: string }[] = [
	{ icon: 'shield', title: 'Giá tốt nhất', description: 'Thấp hơn mọi kênh OTA' },
	{ icon: 'coffee', title: 'Đồ uống chào mừng', description: 'Tặng 01 đồ uống / khách' },
	{ icon: 'sparkle', title: 'Giảm 20% F&B & Spa', description: 'Áp dụng suốt kỳ lưu trú' },
	{ icon: 'clock', title: 'Nhận sớm – Trả muộn', description: 'Miễn phí tuỳ tình trạng phòng' },
];

export default async function OffersPage() {
	const offers = await getOffers();

	return (
		<>
			<PageHero
				title="Ưu đãi đặc biệt"
				subtitle="Đặt trực tiếp trên website để nhận mức giá tốt nhất cùng nhiều quyền lợi độc quyền."
				image={photo('hs-offers-hero', 1920, 1040)}
			/>
			<section className="container-site py-16 lg:py-24">
				<OffersGrid offers={offers} />
			</section>
			<section className="bg-mist py-20">
				<div className="container-site flex flex-col items-center gap-10">
					<SectionHeading
						eyebrow="Đặt trực tiếp"
						title="Cam kết giá tốt nhất"
						description="Tìm thấy giá thấp hơn ở nơi khác? Chúng tôi hoàn lại phần chênh lệch và tặng thêm ưu đãi."
					/>
					<ul className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-4">
						{BENEFITS.map((benefit) => (
							<li key={benefit.title} className="flex flex-col items-center gap-3 bg-white p-8 text-center">
								<span className="flex size-16 items-center justify-center rounded-full bg-gold/12 text-gold">
									<Icon name={benefit.icon} size={28} />
								</span>
								<span className="text-base font-bold text-ink">{benefit.title}</span>
								<span className="text-[13px] text-muted">{benefit.description}</span>
							</li>
						))}
					</ul>
					<ButtonLink href={ROUTES.booking}>Đặt phòng ngay</ButtonLink>
				</div>
			</section>
		</>
	);
}
