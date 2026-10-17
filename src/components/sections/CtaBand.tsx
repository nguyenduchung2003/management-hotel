import { ButtonLink } from '@/components/ui/Button';
import { ROUTES } from '@/config/site';
import type { HomestayInfo } from '@/types/homestay';

interface CtaBandProps {
	title: string;
	description: string;
	info: HomestayInfo;
}

export function CtaBand({ title, description, info }: CtaBandProps) {
	return (
		<section className="bg-forest text-white">
			<div className="container-site flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between">
				<div className="flex flex-col gap-2">
					<h2 className="font-serif text-[28px] md:text-[32px]">{title}</h2>
					<p className="text-[15px] text-white/80">{description}</p>
				</div>
				<div className="flex flex-wrap gap-3">
					<a
						href={info.phoneHref}
						className="inline-flex items-center justify-center border border-white px-7 py-3.5 text-xs font-bold uppercase tracking-[0.12em] lining-nums transition-colors hover:bg-white hover:text-ink"
					>
						Gọi {info.phone}
					</a>
					<ButtonLink href={ROUTES.booking}>Đặt phòng ngay</ButtonLink>
				</div>
			</div>
		</section>
	);
}
