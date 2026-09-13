'use client';

import { getAmenityLabel } from '@/mocks/amenities';
import { AMENITY_ICONS } from '@/utils/amenityIcons';
import type { AmenityId } from '@/types/property';

interface AmenityListProps {
	amenityIds: AmenityId[];
	className?: string;
}

export function AmenityList({ amenityIds, className }: AmenityListProps) {
	return (
		<ul className={`flex flex-wrap gap-x-5 gap-y-2 ${className ?? ''}`}>
			{amenityIds.map((id) => {
				const Icon = AMENITY_ICONS[id];
				return (
					<li key={id} className="flex items-center gap-2 text-sm text-gray-700">
						<Icon />
						{getAmenityLabel(id)}
					</li>
				);
			})}
		</ul>
	);
}
