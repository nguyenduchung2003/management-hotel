'use client';

import { StarFilled } from '@ant-design/icons';

interface RatingStarsProps {
	rating: number;
	reviewCount?: number;
}

export function RatingStars({ rating, reviewCount }: RatingStarsProps) {
	return (
		<span className="inline-flex items-center gap-1 text-sm">
			<StarFilled className="text-amber-500" />
			<span className="font-medium text-gray-800">{rating.toFixed(1)}</span>
			{typeof reviewCount === 'number' && (
				<span className="text-gray-500">({reviewCount} đánh giá)</span>
			)}
		</span>
	);
}
