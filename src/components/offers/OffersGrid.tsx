'use client';

import { useMemo, useState } from 'react';
import { OfferCard } from '@/components/sections/OfferCard';
import { FilterTabs } from '@/components/ui/FilterTabs';
import type { Offer, OfferCategory } from '@/types/homestay';

type Filter = 'all' | OfferCategory;

const FILTERS: { value: Filter; label: string }[] = [
	{ value: 'all', label: 'Tất cả' },
	{ value: 'package', label: 'Gói nghỉ dưỡng' },
	{ value: 'seasonal', label: 'Theo mùa' },
	{ value: 'long-stay', label: 'Lưu trú dài ngày' },
	{ value: 'couple', label: 'Cặp đôi' },
];

export function OffersGrid({ offers }: { offers: Offer[] }) {
	const [filter, setFilter] = useState<Filter>('all');
	const visible = useMemo(
		() => offers.filter((offer) => filter === 'all' || offer.category === filter),
		[offers, filter],
	);

	return (
		<div className="flex flex-col gap-10">
			<FilterTabs label="Lọc ưu đãi" options={FILTERS} value={filter} onChange={setFilter} />
			<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
				{visible.map((offer) => (
					<OfferCard key={offer.id} offer={offer} />
				))}
			</div>
		</div>
	);
}
