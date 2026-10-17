'use client';

import { Modal } from 'antd';
import dayjs from 'dayjs';
import { useState } from 'react';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';
import { ROUTES } from '@/config/site';
import type { Offer } from '@/types/homestay';
import { formatVND } from '@/utils/money';

function offerHref(offer: Offer): string {
	return offer.promoCode
		? `${ROUTES.booking}?promo=${offer.promoCode}`
		: `${ROUTES.contact}?topic=${encodeURIComponent(offer.title)}`;
}

export function OfferCard({ offer }: { offer: Offer }) {
	const [open, setOpen] = useState(false);
	const href = offerHref(offer);
	const ctaLabel = offer.promoCode ? 'Đặt ngay' : 'Gửi yêu cầu';

	return (
		<article className="flex flex-col border border-line bg-white">
			<div className="relative h-[240px] overflow-hidden bg-forest md:h-[260px]">
				<Photo src={offer.image} alt={offer.title} sizes="(min-width: 1024px) 384px, 100vw" />
				<span className="absolute top-4 right-4 bg-gold px-3 py-1.5 text-[13px] font-bold text-white lining-nums">
					{offer.badge}
				</span>
			</div>
			<div className="flex flex-1 flex-col gap-3 p-7">
				<h3 className="text-base font-bold uppercase tracking-[0.04em] text-forest">{offer.title}</h3>
				<p className="flex-1 text-[13px] leading-[1.65]">{offer.description}</p>
				<p className="flex items-baseline gap-1.5">
					<span className="text-[13px] text-muted">Từ</span>
					<span className="font-serif text-[26px] font-bold text-gold lining-nums">
						{formatVND(offer.price)}
					</span>
					<span className="text-[13px] text-muted">{offer.priceUnit}</span>
				</p>
				<div className="flex flex-wrap gap-3">
					<ButtonLink href={href} size="sm">
						{ctaLabel}
					</ButtonLink>
					<Button variant="outline-dark" size="sm" onClick={() => setOpen(true)}>
						Chi tiết
					</Button>
				</div>
			</div>

			<Modal open={open} onCancel={() => setOpen(false)} footer={null} centered title={offer.title}>
				<div className="flex flex-col gap-4 pt-2">
					<p className="text-[15px] leading-[1.7]">{offer.description}</p>
					<ul className="flex flex-col gap-2">
						{offer.terms.map((term) => (
							<li key={term} className="flex items-start gap-2.5">
								<Icon name="check" className="mt-1 shrink-0 text-gold" />
								{term}
							</li>
						))}
					</ul>
					{offer.promoCode && (
						<p className="bg-mist px-4 py-3">
							Mã ưu đãi <b className="text-gold">{offer.promoCode}</b> sẽ được tự động áp dụng khi
							bạn đặt phòng.
						</p>
					)}
					<p className="text-xs text-muted lining-nums">
						Áp dụng đến hết {dayjs(offer.validUntil).format('DD/MM/YYYY')}.
					</p>
					<ButtonLink href={href} block>
						{ctaLabel}
					</ButtonLink>
				</div>
			</Modal>
		</article>
	);
}
