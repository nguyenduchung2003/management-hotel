'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Card, Tag } from 'antd';
import { RatingStars } from '@/components/atoms/RatingStars';
import { PriceTag } from '@/components/atoms/PriceTag';
import type { Property } from '@/types/property';

interface PropertyCardProps {
	property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
	const cheapestRoom = Math.min(...property.roomTypes.map((room) => room.pricePerNight));

	return (
		<Link href={`/property/${property.slug}`}>
			<Card
				hoverable
				className="h-full"
				cover={
					<div className="relative h-48 w-full">
						<Image
							src={property.images[0]}
							alt={property.name}
							fill
							unoptimized
							sizes="(max-width: 768px) 100vw, 33vw"
							className="object-cover"
						/>
						<Tag
							color={property.type === 'hotel' ? 'blue' : 'green'}
							className="absolute left-2 top-2"
						>
							{property.type === 'hotel' ? 'Khách sạn' : 'Homestay'}
						</Tag>
					</div>
				}
			>
				<div className="flex flex-col gap-1">
					<h3 className="line-clamp-1 font-semibold text-gray-900">{property.name}</h3>
					<p className="line-clamp-1 text-sm text-gray-500">{property.city}</p>
					<RatingStars rating={property.rating} reviewCount={property.reviewCount} />
					<div className="mt-1">
						<PriceTag amount={cheapestRoom} suffix="/ đêm" />
					</div>
				</div>
			</Card>
		</Link>
	);
}
