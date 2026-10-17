import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/layout/PageHero';
import { ContactForm } from '@/components/sections/ContactForm';
import { buttonClass } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';
import { GoldDivider, SectionHeading } from '@/components/ui/SectionHeading';
import { ROUTES } from '@/config/site';
import { getExtraServices, getServiceFeatures } from '@/repository/contentRepository';
import { cn } from '@/utils/cn';
import { photo } from '@/utils/image';

export const metadata: Metadata = {
	title: 'Ẩm thực & Dịch vụ',
	description: 'Nhà hàng, rooftop café, spa, đưa đón sân bay và tour cho khách lưu trú.',
};

const INQUIRY_ANCHOR = 'gui-yeu-cau';

export default async function ServicesPage(props: PageProps<'/dich-vu'>) {
	const params = await props.searchParams;
	const [services, extras] = await Promise.all([getServiceFeatures(), getExtraServices()]);
	const selected = services.find((service) => service.slug === params['dich-vu']);
	const topics = [...services.map((service) => service.name), 'Dịch vụ khác'];

	return (
		<>
			<PageHero
				title="Ẩm thực & Dịch vụ"
				subtitle="Từ bữa sáng đậm vị Hà Nội đến liệu pháp spa thư giãn – mọi trải nghiệm đều trong tầm tay."
				image={photo('hs-services-hero', 1920, 1040)}
			/>

			<section className="container-site flex flex-col gap-20 py-20 lg:gap-24 lg:py-24">
				{services.map((service, index) => (
					<article
						key={service.id}
						id={service.slug}
						className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-20"
					>
						<div className={cn('relative aspect-[600/460] bg-forest', index % 2 === 1 && 'lg:order-2')}>
							<Photo src={service.image} alt={service.name} sizes="(min-width: 1024px) 600px, 100vw" />
						</div>
						<div className="flex flex-col gap-5">
							<p className="eyebrow">{service.eyebrow}</p>
							<h2 className="font-serif text-3xl text-forest md:text-[40px]">{service.name}</h2>
							<GoldDivider />
							<p className="text-[15px] leading-[1.75]">{service.description}</p>
							<ul className="flex flex-col gap-2.5">
								{service.info.map((item) => (
									<li key={item.label} className="flex items-center gap-2.5 text-sm text-ink lining-nums">
										<Icon name={item.icon} className="text-gold" />
										{item.label}
									</li>
								))}
							</ul>
							<div>
								<Link
									href={`${ROUTES.services}?dich-vu=${service.slug}#${INQUIRY_ANCHOR}`}
									scroll={false}
									className={buttonClass()}
								>
									{service.primaryCta}
								</Link>
							</div>
						</div>
					</article>
				))}
			</section>

			<section className="bg-mist py-20">
				<div className="container-site flex flex-col gap-12">
					<SectionHeading eyebrow="Tiện ích" title="Dịch vụ khác" />
					<ul className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
						{extras.map((extra) => (
							<li
								key={extra.label}
								className="flex flex-col items-center gap-3.5 bg-white px-6 py-8 text-center"
							>
								<Icon name={extra.icon} size={32} strokeWidth={1.4} className="text-gold" />
								<span className="text-[15px] font-bold text-ink">{extra.label}</span>
							</li>
						))}
					</ul>
				</div>
			</section>

			<section id={INQUIRY_ANCHOR} className="scroll-mt-20 bg-forest py-20">
				<div className="container-site grid items-center gap-12 lg:grid-cols-[440px_1fr] lg:gap-20">
					<div className="flex flex-col gap-5">
						<p className="eyebrow">Đặt dịch vụ</p>
						<h2 className="font-serif text-3xl leading-tight text-white md:text-[40px]">
							Gửi yêu cầu cho chúng tôi
						</h2>
						<GoldDivider />
						<p className="text-[15px] leading-[1.7] text-white/80">
							Để lại thông tin, đội ngũ lễ tân sẽ liên hệ xác nhận trong vòng 30 phút.
						</p>
					</div>
					<div className="bg-white p-6 md:p-10">
						<ContactForm
							key={selected?.slug ?? 'default'}
							topics={topics}
							defaultTopic={selected?.name}
							source="service"
							submitLabel="Gửi yêu cầu"
						/>
					</div>
				</div>
			</section>
		</>
	);
}
