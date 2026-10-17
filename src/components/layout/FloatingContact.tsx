import { Icon } from '@/components/ui/Icon';
import type { HomestayInfo } from '@/types/homestay';

export function FloatingContact({ info }: { info: HomestayInfo }) {
	return (
		<div className="no-print fixed right-4 bottom-4 z-40 flex flex-col gap-3 md:right-6 md:bottom-6">
			<a
				href={info.zaloHref}
				target="_blank"
				rel="noreferrer"
				aria-label="Chat Zalo với homestay"
				className="flex size-12 items-center justify-center rounded-full bg-gold text-white shadow-lg transition-transform hover:scale-105"
			>
				<Icon name="chat" size={22} />
			</a>
			<a
				href={info.phoneHref}
				aria-label={`Gọi ${info.phone}`}
				className="flex size-12 items-center justify-center rounded-full bg-forest text-white shadow-lg transition-transform hover:scale-105"
			>
				<Icon name="phone" size={20} />
			</a>
		</div>
	);
}
