import Link from 'next/link';
import { Logo } from '@/components/layout/Logo';
import { NewsletterForm } from '@/components/layout/NewsletterForm';
import { Icon, type IconName } from '@/components/ui/Icon';
import { ROUTES, SITE } from '@/config/site';
import type { HomestayInfo } from '@/types/homestay';

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
	{
		title: 'Homestay',
		links: [
			{ label: 'Giới thiệu', href: ROUTES.about },
			{ label: 'Phòng & Suite', href: ROUTES.rooms },
			{ label: 'Thư viện ảnh', href: ROUTES.gallery },
			{ label: 'Ưu đãi', href: ROUTES.offers },
			{ label: 'Liên hệ', href: ROUTES.contact },
		],
	},
	{
		title: 'Dịch vụ',
		links: [
			{ label: 'Nhà hàng & Bữa sáng', href: `${ROUTES.services}#nha-hang` },
			{ label: 'Rooftop Café', href: `${ROUTES.services}#rooftop-cafe` },
			{ label: 'Spa & Massage', href: `${ROUTES.services}#lotus-spa` },
			{ label: 'Đưa đón & Tour', href: `${ROUTES.services}#dua-don-tour` },
		],
	},
	{
		title: 'Chính sách',
		links: [
			{ label: 'Đặt phòng & thanh toán', href: `${ROUTES.policy}#dat-phong` },
			{ label: 'Huỷ phòng', href: `${ROUTES.policy}#huy-phong` },
			{ label: 'Bảo mật thông tin', href: `${ROUTES.policy}#bao-mat` },
			{ label: 'Tra cứu đặt phòng', href: ROUTES.manageBooking },
		],
	},
];

export function SiteFooter({ info }: { info: HomestayInfo }) {
	const socials: { icon: IconName; href: string; label: string }[] = [
		{ icon: 'facebook', href: info.social.facebook, label: 'Facebook' },
		{ icon: 'instagram', href: info.social.instagram, label: 'Instagram' },
		{ icon: 'youtube', href: info.social.youtube, label: 'YouTube' },
		{ icon: 'chat', href: info.zaloHref, label: 'Zalo' },
	];

	return (
		<footer className="bg-forest text-white">
			<div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.1fr] lg:gap-10 lg:py-[72px]">
				<div className="flex flex-col gap-5">
					<Logo tone="light" />
					<p className="text-[13px] leading-[1.7] text-white/75">
						Homestay boutique giữa lòng phố cổ Hà Nội – lưu giữ nét duyên Hà Thành với sự phục vụ
						tận tâm như ở nhà.
					</p>
					<ul className="flex flex-col gap-3 text-[13px] text-white/90">
						<li className="flex items-start gap-2.5">
							<Icon name="pin" className="mt-0.5 shrink-0 text-gold" />
							{info.address}
						</li>
						<li>
							<a href={info.phoneHref} className="flex items-center gap-2.5 hover:text-gold">
								<Icon name="phone" className="text-gold" />
								<span className="lining-nums">{info.phone}</span>
							</a>
						</li>
						<li>
							<a href={`mailto:${info.email}`} className="flex items-center gap-2.5 hover:text-gold">
								<Icon name="mail" className="text-gold" />
								{info.email}
							</a>
						</li>
					</ul>
				</div>

				{COLUMNS.map((column) => (
					<div key={column.title} className="flex flex-col gap-3.5">
						<h2 className="text-[13px] font-bold uppercase tracking-[0.16em] text-gold">
							{column.title}
						</h2>
						<span aria-hidden="true" className="block h-0.5 w-8 bg-gold" />
						<ul className="flex flex-col gap-3.5 text-[13px] text-white/80">
							{column.links.map((link) => (
								<li key={link.href}>
									<Link href={link.href} className="hover:text-gold">
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</div>
				))}

				<div className="flex flex-col gap-3.5">
					<h2 className="text-[13px] font-bold uppercase tracking-[0.16em] text-gold">
						Nhận ưu đãi
					</h2>
					<span aria-hidden="true" className="block h-0.5 w-8 bg-gold" />
					<p className="text-[13px] leading-[1.65] text-white/80">
						Đăng ký để nhận ưu đãi độc quyền dành cho khách đặt trực tiếp.
					</p>
					<NewsletterForm />
					<div className="mt-1 flex gap-2.5">
						{socials.map((social) => (
							<a
								key={social.label}
								href={social.href}
								aria-label={social.label}
								target="_blank"
								rel="noreferrer"
								className="flex size-9 items-center justify-center rounded-full border border-white/30 transition-colors hover:border-gold hover:text-gold"
							>
								<Icon name={social.icon} />
							</a>
						))}
					</div>
				</div>
			</div>

			<div className="border-t border-white/12">
				<div className="container-site flex flex-col gap-2 py-5 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
					<p>
						© {info.foundedYear} – nay {SITE.name}. Bảo lưu mọi quyền.
					</p>
					<p>Chấp nhận: VISA · Mastercard · JCB · MoMo · VNPay · Chuyển khoản</p>
				</div>
			</div>
		</footer>
	);
}
