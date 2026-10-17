import { Icon } from '@/components/ui/Icon';

export function Stars({ count = 5, size = 14 }: { count?: number; size?: number }) {
	return (
		<span className="inline-flex gap-0.5 text-gold" aria-label={`${count} trên 5 sao`}>
			{Array.from({ length: count }, (_, index) => (
				<Icon key={index} name="star" size={size} />
			))}
		</span>
	);
}
