'use client';

import Image from 'next/image';
import { Rate } from 'antd';
import type { Review } from '@/types/property';
import { formatDate } from '@/utils/format';

export function ReviewItem({ review }: { review: Review }) {
	return (
		<div className="flex gap-3 border-b border-gray-100 py-4 last:border-none">
			<Image
				src={review.avatar}
				alt={review.guestName}
				width={40}
				height={40}
				unoptimized
				className="h-10 w-10 rounded-full object-cover"
			/>
			<div className="flex-1">
				<div className="flex items-center justify-between">
					<span className="font-medium text-gray-900">{review.guestName}</span>
					<span className="text-xs text-gray-400">{formatDate(review.createdAt)}</span>
				</div>
				<Rate disabled defaultValue={review.rating} className="text-xs" />
				<p className="mt-1 text-sm text-gray-600">{review.comment}</p>
			</div>
		</div>
	);
}
