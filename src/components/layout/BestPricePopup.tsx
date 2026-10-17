'use client';

import { useEffect, useState } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';
import { ROUTES } from '@/config/site';
import { photo } from '@/utils/image';

const SEEN_KEY = 'hs_best_price_seen';
const PERKS = [
	'Cam kết giá tốt nhất so với các kênh OTA',
	'Tặng 01 đồ uống chào mừng',
	'Giảm 20% dịch vụ ăn uống & spa',
	'Giảm 30% dịch vụ giặt là',
	'Miễn phí nhận phòng sớm / trả phòng muộn*',
];

/** Popup "Best price here" — hiện 1 lần mỗi phiên truy cập. */
export function BestPricePopup() {
	const [open, setOpen] = useState(false);

	useEffect(() => {
		const timer = window.setTimeout(() => {
			try {
				if (window.sessionStorage.getItem(SEEN_KEY)) return;
				window.sessionStorage.setItem(SEEN_KEY, '1');
			} catch {
				// sessionStorage bị chặn — vẫn hiển thị popup
			}
			setOpen(true);
		}, 1500);
		return () => window.clearTimeout(timer);
	}, []);

	useEffect(() => {
		if (!open) return;
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') setOpen(false);
		};
		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	}, [open]);

	if (!open) return null;

	return (
		<div
			className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4"
			onClick={() => setOpen(false)}
		>
			<div
				role="dialog"
				aria-modal="true"
				aria-labelledby="best-price-title"
				className="relative w-full max-w-[480px] bg-white shadow-2xl"
				onClick={(event) => event.stopPropagation()}
			>
				<div className="relative h-[200px] bg-forest">
					<Photo src={photo('hs-popup', 960, 400)} alt="" sizes="480px" />
				</div>
				<button
					type="button"
					onClick={() => setOpen(false)}
					aria-label="Đóng"
					className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-white text-ink"
				>
					<Icon name="close" />
				</button>
				<div className="flex flex-col items-center gap-3.5 px-8 pt-7 pb-8 text-center">
					<p className="eyebrow">Best price here</p>
					<h2 id="best-price-title" className="font-serif text-[28px] leading-tight text-forest">
						Đặt trực tiếp – Giá tốt nhất
					</h2>
					<ul className="flex w-full flex-col gap-2.5 text-left">
						{PERKS.map((perk) => (
							<li key={perk} className="flex items-center gap-2.5">
								<Icon name="check" className="shrink-0 text-gold" />
								{perk}
							</li>
						))}
					</ul>
					<ButtonLink href={ROUTES.booking} block onClick={() => setOpen(false)}>
						Đặt phòng ngay
					</ButtonLink>
					<p className="text-[11px] text-muted">*Tuỳ tình trạng phòng trống</p>
				</div>
			</div>
		</div>
	);
}
