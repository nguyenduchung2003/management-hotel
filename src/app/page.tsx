import Link from 'next/link';
import { BestPricePopup } from '@/components/layout/BestPricePopup';
import { HeroSlider } from '@/components/home/HeroSlider';
import { RoomsCarousel } from '@/components/home/RoomsCarousel';
import { BookingBar } from '@/components/sections/BookingBar';
import { MapEmbed } from '@/components/sections/MapEmbed';
import { OfferCard } from '@/components/sections/OfferCard';
import { ReviewCard } from '@/components/sections/ReviewCard';
import { ServiceCard } from '@/components/sections/ServiceCard';
import { ButtonLink } from '@/components/ui/Button';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';
import { GoldDivider, SectionHeading } from '@/components/ui/SectionHeading';
import { Stars } from '@/components/ui/Stars';
import { ROUTES } from '@/config/site';
import {
	getHeroSlides,
	getOffers,
	getReviews,
	getServiceFeatures,
} from '@/repository/contentRepository';
import { getHomestayInfo } from '@/repository/homestayRepository';
import { getRooms } from '@/repository/roomRepository';
import { photo } from '@/utils/image';

const HIGHLIGHTS: { icon: IconName; title: string; description: string }[] = [
	{ icon: 'pin', title: 'Vị trí trung tâm', description: '5 phút đi bộ tới Hồ Gươm, chợ đêm và phố đi bộ.' },
	{
		icon: 'sparkle',
		title: 'Không gian sang trọng',
		description: 'Nội thất gỗ, gạch bông và đèn lồng mang hồn Hà Nội xưa.',
	},
	{
		icon: 'heart',
		title: 'Phục vụ tận tâm',
		description: 'Chủ nhà hỗ trợ 24/7, tư vấn lịch trình như người thân.',
	},
];

export default async function HomePage() {
	const [info, slides, rooms, offers, services, reviews] = await Promise.all([
		getHomestayInfo(),
		getHeroSlides(),
		getRooms(),
		getOffers(),
		getServiceFeatures(),
		getReviews(),
	]);

	return (
		<>
			<HeroSlider slides={slides}>
				<BookingBar className="max-w-[1200px]" />
			</HeroSlider>

			{/* Chào mừng */}
			<section className="container-site grid items-center gap-14 py-20 lg:grid-cols-[520px_1fr] lg:gap-20 lg:py-24">
				<div className="flex flex-col gap-6">
					<p className="eyebrow">Chào mừng</p>
					<h2 className="font-serif text-3xl leading-tight text-forest md:text-[44px]">
						Chào mừng đến với {info.name}
					</h2>
					<GoldDivider />
					<p className="text-[15px] leading-[1.75]">{info.intro}</p>
					<ul className="flex flex-col gap-4">
						{HIGHLIGHTS.map((item) => (
							<li key={item.title} className="flex gap-4">
								<span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-gold/12 text-gold">
									<Icon name={item.icon} size={22} />
								</span>
								<span className="flex flex-col gap-1">
									<span className="text-[15px] font-bold text-ink">{item.title}</span>
									<span className="text-[13px] leading-[1.6]">{item.description}</span>
								</span>
							</li>
						))}
					</ul>
					<div>
						<ButtonLink href={ROUTES.about} variant="outline-dark">
							Về chúng tôi
						</ButtonLink>
					</div>
				</div>
				<div className="grid grid-cols-[1.65fr_1fr] items-end gap-4 md:gap-6">
					<div className="relative aspect-[2/3] bg-forest">
						<Photo src={photo('hs-facade', 720, 1080)} alt="Mặt tiền homestay" sizes="(min-width: 1024px) 360px, 60vw" />
					</div>
					<div className="flex flex-col gap-4 md:gap-6">
						<div className="relative aspect-[216/300] bg-forest">
							<Photo src={photo('hs-interior', 432, 600)} alt="Nội thất phòng" sizes="(min-width: 1024px) 216px, 35vw" />
						</div>
						<div className="flex flex-col gap-2 bg-forest p-5 text-white md:p-6">
							<span className="font-serif text-4xl font-bold text-gold lining-nums md:text-[44px]">
								{info.rating}
							</span>
							<Stars />
							<span className="text-xs leading-normal text-white/85 lining-nums">
								{info.reviewCount.toLocaleString('vi-VN')}+ đánh giá trên Google, Booking & TripAdvisor
							</span>
						</div>
					</div>
				</div>
			</section>

			{/* Phòng & Suite */}
			<section className="bg-mist py-20 lg:py-24">
				<div className="container-site flex flex-col gap-12">
					<SectionHeading
						eyebrow="Nghỉ dưỡng"
						title="Phòng & Suite"
						align="left"
						action={
							<ButtonLink href={ROUTES.rooms} variant="outline-dark" className="self-start md:self-auto">
								Xem tất cả phòng
							</ButtonLink>
						}
					/>
					<RoomsCarousel rooms={rooms} />
				</div>
			</section>

			{/* Ưu đãi */}
			<section className="container-site flex flex-col gap-12 py-20 lg:py-24">
				<SectionHeading
					eyebrow="Ưu đãi"
					title="Ưu đãi đặc biệt"
					align="left"
					action={
						<ButtonLink href={ROUTES.offers} variant="outline-dark" className="self-start md:self-auto">
							Xem tất cả ưu đãi
						</ButtonLink>
					}
				/>
				<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
					{offers.slice(0, 3).map((offer) => (
						<OfferCard key={offer.id} offer={offer} />
					))}
				</div>
			</section>

			{/* Khám phá */}
			<section className="container-site flex flex-col gap-12 pb-20 lg:pb-24">
				<SectionHeading
					eyebrow="Trải nghiệm"
					title={`Khám phá ${info.name}`}
					description="Không chỉ là nơi nghỉ chân – mỗi góc nhỏ đều được chăm chút để bạn cảm nhận trọn vẹn nhịp sống Hà Nội."
				/>
				<div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
					{services.map((service) => (
						<ServiceCard key={service.id} service={service} />
					))}
				</div>
				<Link
					href={`${ROUTES.services}#dua-don-tour`}
					className="group relative flex min-h-[320px] flex-col justify-center gap-3.5 overflow-hidden bg-forest px-8 py-12 text-white md:px-16"
				>
					<Photo src={photo('hs-tour-banner', 2400, 640)} alt="" sizes="(min-width: 1232px) 1200px, 100vw" className="transition-transform duration-700 group-hover:scale-105" />
					<div className="absolute inset-0 bg-linear-to-r from-black/70 to-transparent" />
					<p className="eyebrow relative">Tour & trải nghiệm</p>
					<h3 className="relative max-w-[560px] font-serif text-3xl leading-tight md:text-4xl">
						Khám phá Hạ Long, Ninh Bình, Sa Pa cùng chúng tôi
					</h3>
					<p className="relative text-sm text-white/85">
						Tour ghép & tour riêng, giá ưu đãi dành cho khách lưu trú.
					</p>
					<span className="relative mt-2 inline-flex w-fit border border-white px-7 py-3.5 text-xs font-bold uppercase tracking-[0.12em] transition-colors group-hover:bg-white group-hover:text-ink">
						Xem các tour
					</span>
				</Link>
			</section>

			{/* Khoảnh khắc */}
			<section className="bg-mist py-20 lg:py-24">
				<div className="container-site flex flex-col items-center gap-12">
					<SectionHeading
						eyebrow="#TenHomestay"
						title="Khoảnh khắc của bạn"
						description="Chia sẻ trải nghiệm với hashtag #TenHomestay để có cơ hội nhận voucher nghỉ dưỡng miễn phí."
					/>
					<div className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-4">
						{reviews.map((review) => (
							<ReviewCard key={review.id} review={review} />
						))}
					</div>
					<ButtonLink href={ROUTES.about} variant="outline-dark">
						Đọc thêm đánh giá
					</ButtonLink>
				</div>
			</section>

			{/* Tìm đường */}
			<section className="container-site py-20 lg:py-24">
				<div className="grid lg:grid-cols-[760px_1fr]">
					<MapEmbed query={info.mapQuery} className="h-[360px] lg:h-[460px]" />
					<div className="flex flex-col justify-center gap-6 bg-forest p-8 text-white md:p-12">
						<h2 className="font-serif text-[30px] leading-tight">Tìm đường đến homestay</h2>
						{[
							{ icon: 'pin' as const, label: 'Địa chỉ', value: info.address },
							{ icon: 'phone' as const, label: 'Điện thoại / Zalo', value: info.phone },
							{ icon: 'mail' as const, label: 'Email', value: info.email },
							{
								icon: 'clock' as const,
								label: 'Lễ tân',
								value: `24/7 – Nhận phòng ${info.checkInTime} · Trả phòng ${info.checkOutTime}`,
							},
						].map((item) => (
							<div key={item.label} className="flex gap-3.5">
								<Icon name={item.icon} size={20} className="mt-0.5 shrink-0 text-gold" />
								<div className="flex flex-col gap-1">
									<span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
										{item.label}
									</span>
									<span className="text-sm leading-normal lining-nums">{item.value}</span>
								</div>
							</div>
						))}
						<div>
							<a
								href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(info.mapQuery)}`}
								target="_blank"
								rel="noreferrer"
								className="inline-flex border border-white px-7 py-3.5 text-xs font-bold uppercase tracking-[0.12em] transition-colors hover:bg-white hover:text-ink"
							>
								Chỉ đường
							</a>
						</div>
					</div>
				</div>
			</section>

			<BestPricePopup />
		</>
	);
}
