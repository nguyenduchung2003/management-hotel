import Image from 'next/image';
import Link from 'next/link';
import type { Destination } from '@/repository/propertyRepository';

export function DestinationCard({ destination }: { destination: Destination }) {
	return (
		<Link
			href={`/search?city=${encodeURIComponent(destination.city)}`}
			className="group relative block h-40 overflow-hidden rounded-xl"
		>
			<Image
				src={destination.image}
				alt={destination.city}
				fill
				unoptimized
				className="object-cover transition-transform duration-300 group-hover:scale-110"
			/>
			<div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
			<div className="absolute bottom-3 left-3 text-white">
				<p className="font-semibold">{destination.city}</p>
				<p className="text-xs text-white/80">{destination.propertyCount} chỗ ở</p>
			</div>
		</Link>
	);
}
