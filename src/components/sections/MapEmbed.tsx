import { cn } from '@/utils/cn';

export function MapEmbed({ query, className }: { query: string; className?: string }) {
	return (
		<iframe
			title={`Bản đồ: ${query}`}
			src={`https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=16&output=embed`}
			loading="lazy"
			referrerPolicy="no-referrer-when-downgrade"
			className={cn('block w-full border-0 grayscale-[30%]', className)}
		/>
	);
}
