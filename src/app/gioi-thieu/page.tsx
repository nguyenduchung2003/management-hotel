import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { CtaBand } from '@/components/sections/CtaBand';
import { ReviewCard } from '@/components/sections/ReviewCard';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';
import { GoldDivider, SectionHeading } from '@/components/ui/SectionHeading';
import { getReviews } from '@/repository/contentRepository';
import { getAboutContent, getHomestayInfo } from '@/repository/homestayRepository';
import { photo } from '@/utils/image';

export const metadata: Metadata = {
	title: 'Giới thiệu',
	description: 'Câu chuyện về một ngôi nhà ống cổ và những người yêu Hà Nội.',
};

export default async function AboutPage() {
	const [info, about, reviews] = await Promise.all([getHomestayInfo(), getAboutContent(), getReviews()]);

	return (
		<>
			<PageHero
				title="Về chúng tôi"
				subtitle="Câu chuyện về một ngôi nhà ống cổ và những người yêu Hà Nội."
				image={photo('hs-about-hero', 1920, 1040)}
			/>

			<section className="container-site grid items-center gap-14 py-20 lg:grid-cols-[600px_1fr] lg:gap-20 lg:py-24">
				<div className="grid grid-cols-[1.4fr_1fr] items-end gap-4 md:gap-5">
					<div className="relative aspect-[340/540] bg-forest">
						<Photo src={photo('hs-old-house', 680, 1080)} alt="Ngôi nhà ống xưa" sizes="(min-width: 1024px) 340px, 55vw" />
					</div>
					<div className="flex flex-col gap-4 md:gap-5">
						<div className="relative aspect-[240/280] bg-forest">
							<Photo src={photo('hs-host', 480, 560)} alt="Chủ nhà" sizes="(min-width: 1024px) 240px, 40vw" />
						</div>
						<div className="flex flex-col gap-1 bg-gold p-5 text-white md:p-6">
							<span className="font-serif text-2xl font-bold lining-nums md:text-[32px]">Từ {info.foundedYear}</span>
							<span className="text-[13px] lining-nums">Hơn {info.guestsServed} lượt khách</span>
						</div>
					</div>
				</div>
				<div className="flex flex-col gap-5">
					<p className="eyebrow">Câu chuyện</p>
					<h2 className="font-serif text-3xl leading-tight text-forest md:text-[44px]">
						Ngôi nhà ống trăm tuổi giữa phố cổ
					</h2>
					<GoldDivider />
					<p className="text-[15px] leading-[1.75]">
						{info.name} ra đời từ ngôi nhà ống được xây dựng từ những năm 1920 trên con phố cổ. Chúng tôi giữ
						lại từng viên gạch bông, khung cửa gỗ và giếng trời – những ký ức đẹp nhất của Hà Nội xưa.
					</p>
					<p className="text-[15px] leading-[1.75]">
						Sau hơn hai năm phục dựng tỉ mỉ, ngôi nhà trở thành homestay boutique với {info.roomCount} phòng
						nghỉ, nơi mỗi vị khách được chào đón như một thành viên trong gia đình.
					</p>
					<p className="flex flex-col gap-0.5">
						<span className="font-serif text-[26px] italic text-gold">Tên chủ nhà</span>
						<span className="text-xs text-muted">Người sáng lập & chủ nhà</span>
					</p>
				</div>
			</section>

			<section className="bg-forest py-16">
				<ul className="container-site grid grid-cols-2 gap-y-10 lg:grid-cols-4">
					{about.stats.map((stat) => (
						<li
							key={stat.label}
							className="flex flex-col items-center gap-2 text-center lg:border-r lg:border-white/15 lg:last:border-r-0"
						>
							<span className="font-serif text-4xl font-bold text-gold lining-nums md:text-[52px]">{stat.value}</span>
							<span className="text-sm text-white/85">{stat.label}</span>
						</li>
					))}
				</ul>
			</section>

			<section className="container-site flex flex-col gap-12 py-20 lg:py-24">
				<SectionHeading eyebrow="Giá trị cốt lõi" title="Điều làm nên sự khác biệt" />
				<ul className="grid gap-6 md:grid-cols-3">
					{about.values.map((value) => (
						<li key={value.title} className="flex flex-col items-center gap-4 border border-line p-10 text-center">
							<span className="flex size-18 items-center justify-center rounded-full bg-gold/12 text-gold">
								<Icon name={value.icon} size={30} />
							</span>
							<h3 className="font-serif text-2xl text-forest">{value.title}</h3>
							<p className="text-sm leading-[1.7]">{value.description}</p>
						</li>
					))}
				</ul>
			</section>

			<section className="bg-mist py-20 lg:py-24">
				<div className="container-site flex flex-col gap-12">
					<SectionHeading eyebrow="Giải thưởng" title="Được du khách tin chọn" />
					<ul className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
						{about.awards.map((award) => (
							<li key={award.platform} className="flex flex-col items-center gap-2 bg-white p-6 text-center md:p-8">
								<Icon name="award" size={36} strokeWidth={1.4} className="text-gold" />
								<span className="text-[13px] font-bold uppercase tracking-[0.06em] text-ink">
									{award.platform}
								</span>
								<span className="font-serif text-4xl font-bold text-gold lining-nums">{award.score}</span>
								<span className="text-xs text-muted">{award.label}</span>
							</li>
						))}
					</ul>
					<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
						{reviews.map((review) => (
							<ReviewCard key={review.id} review={review} />
						))}
					</div>
				</div>
			</section>

			<CtaBand
				title="Sẵn sàng cho chuyến đi Hà Nội?"
				description="Đặt phòng trực tiếp để nhận giá tốt nhất và nhiều ưu đãi độc quyền."
				info={info}
			/>
		</>
	);
}
