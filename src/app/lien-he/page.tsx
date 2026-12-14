import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { ContactForm } from '@/components/sections/ContactForm';
import { MapEmbed } from '@/components/sections/MapEmbed';
import { Icon, type IconName } from '@/components/ui/Icon';
import { GoldDivider, SectionHeading } from '@/components/ui/SectionHeading';
import { getSiteImages } from '@/repository/contentRepository';
import { getFaqs, getHomestayInfo, getTravelDirections } from '@/repository/homestayRepository';

export const metadata: Metadata = {
	title: 'Liên hệ',
	description: 'Địa chỉ, hotline, bản đồ và hướng dẫn đường đi tới homestay.',
};

const TOPICS = ['Đặt phòng', 'Ưu đãi / gói nghỉ dưỡng', 'Dịch vụ & tour', 'Hợp tác', 'Khác'];

export default async function ContactPage(props: PageProps<'/lien-he'>) {
	const params = await props.searchParams;
	const [info, faqs, directions, images] = await Promise.all([getHomestayInfo(), getFaqs(), getTravelDirections(), getSiteImages()]);
	const offerTopic = typeof params.topic === 'string' ? params.topic.slice(0, 80) : undefined;

	const contacts: { icon: IconName; label: string; value: string; href?: string }[] = [
		{ icon: 'pin', label: 'Địa chỉ', value: info.address },
		{ icon: 'phone', label: 'Hotline / Zalo', value: info.phone, href: info.phoneHref },
		{ icon: 'mail', label: 'Email', value: info.email, href: `mailto:${info.email}` },
		{
			icon: 'clock',
			label: 'Lễ tân',
			value: `Phục vụ 24/7 · Nhận ${info.checkInTime} · Trả ${info.checkOutTime}`,
		},
	];

	return (
		<>
			<PageHero
				title="Liên hệ"
				subtitle="Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn 24/7."
				image={images.contactHero}
			/>

			<section className="container-site grid gap-12 py-20 lg:grid-cols-[440px_1fr] lg:py-24">
				<div className="flex flex-col gap-6">
					<p className="eyebrow">Thông tin liên hệ</p>
					<h2 className="font-serif text-3xl leading-tight text-forest md:text-[40px]">
						Hãy kết nối với chúng tôi
					</h2>
					<GoldDivider />
					<p className="text-[15px] leading-[1.7]">
						Có câu hỏi về đặt phòng, dịch vụ hay lịch trình tham quan? Gửi tin nhắn hoặc gọi trực tiếp cho
						chúng tôi.
					</p>
					<ul className="flex flex-col gap-3">
						{contacts.map((item) => {
							const content = (
								<>
									<span className="flex size-12 shrink-0 items-center justify-center bg-gold text-white">
										<Icon name={item.icon} size={22} />
									</span>
									<span className="flex flex-col gap-1">
										<span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
											{item.label}
										</span>
										<span className="text-[15px] font-semibold text-ink lining-nums">{item.value}</span>
									</span>
								</>
							);
							return (
								<li key={item.label}>
									{item.href ? (
										<a href={item.href} className="flex items-center gap-4 bg-mist p-5 transition-colors hover:bg-gold/10">
											{content}
										</a>
									) : (
										<div className="flex items-center gap-4 bg-mist p-5">{content}</div>
									)}
								</li>
							);
						})}
					</ul>
				</div>
				<div className="border border-line bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.06)] md:p-12">
					<h2 className="font-serif text-[32px] text-forest">Gửi tin nhắn</h2>
					<p className="mb-6 text-sm text-muted">Chúng tôi sẽ phản hồi trong vòng 30 phút.</p>
					<ContactForm
						topics={offerTopic ? [offerTopic, ...TOPICS] : TOPICS}
						defaultTopic={offerTopic}
						defaultMessage={offerTopic ? `Tôi quan tâm tới "${offerTopic}". Vui lòng tư vấn giúp tôi.` : undefined}
						source={offerTopic ? 'offer' : 'contact'}
					/>
				</div>
			</section>

			<MapEmbed query={info.mapQuery} className="h-[420px] md:h-[520px]" />

			<section className="container-site flex flex-col gap-12 py-20 lg:py-24">
				<SectionHeading eyebrow="Di chuyển" title="Hướng dẫn đường đi" />
				<ul className="grid gap-6 md:grid-cols-3">
					{directions.map((direction) => (
						<li key={direction.from} className="flex gap-4.5 border border-line p-7">
							<Icon name={direction.icon} size={32} strokeWidth={1.4} className="shrink-0 text-gold" />
							<span className="flex flex-col gap-1.5">
								<span className="text-base font-bold text-ink">{direction.from}</span>
								<span className="text-[13px] leading-[1.65] lining-nums">{direction.detail}</span>
							</span>
						</li>
					))}
				</ul>
			</section>

			<section id="hoi-dap" className="scroll-mt-24 bg-mist py-20 lg:py-24">
				<div className="container-site flex flex-col items-center gap-12">
					<SectionHeading eyebrow="Hỏi đáp" title="Câu hỏi thường gặp" />
					<div className="flex w-full max-w-[880px] flex-col gap-3">
						{faqs.map((faq, index) => (
							<details key={faq.id} open={index === 0} className="group bg-white">
								<summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-7 py-5.5 text-base font-bold text-ink">
									{faq.question}
									<Icon name="plus" size={20} className="shrink-0 text-gold transition-transform group-open:rotate-45" />
								</summary>
								<p className="px-7 pb-6 text-sm leading-[1.7]">{faq.answer}</p>
							</details>
						))}
					</div>
				</div>
			</section>
		</>
	);
}
