import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';
import { ROUTES } from '@/config/site';
import type { ServiceFeature } from '@/types/homestay';

export function ServiceCard({ service }: { service: ServiceFeature }) {
	return (
		<Link href={`${ROUTES.services}#${service.slug}`} className="group flex flex-col gap-3.5">
			<div className="relative aspect-[282/340] overflow-hidden bg-forest">
				<Photo
					src={service.image}
					alt={service.name}
					sizes="(min-width: 1024px) 282px, 50vw"
					className="transition-transform duration-700 group-hover:scale-105"
				/>
			</div>
			<h3 className="text-base font-bold text-ink">{service.name}</h3>
			<p className="text-[13px] leading-[1.65]">{service.teaser}</p>
			<span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-gold">
				Đọc thêm
				<Icon name="arrowRight" size={14} className="transition-transform group-hover:translate-x-1" />
			</span>
		</Link>
	);
}
