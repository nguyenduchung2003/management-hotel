'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Checkbox, Radio, Slider } from 'antd';
import { AMENITIES } from '@/mocks/amenities';
import { formatCurrencyVND } from '@/utils/format';
import type { AmenityId, PropertyType } from '@/types/property';

const FILTER_AMENITIES: AmenityId[] = [
	'wifi',
	'pool',
	'breakfast',
	'parking',
	'kitchen',
	'pet-friendly',
];
const MAX_PRICE = 3_000_000;

export function SearchFilters() {
	const router = useRouter();
	const searchParams = useSearchParams();

	const type = (searchParams.get('type') as PropertyType | null) ?? undefined;
	const minPrice = Number(searchParams.get('minPrice') ?? 0);
	const maxPrice = Number(searchParams.get('maxPrice') ?? MAX_PRICE);
	const amenityIds = (searchParams.get('amenityIds')?.split(',').filter(Boolean) ??
		[]) as AmenityId[];

	function updateParams(updates: Record<string, string | null>) {
		const params = new URLSearchParams(searchParams.toString());
		for (const [key, value] of Object.entries(updates)) {
			if (value === null || value === '') params.delete(key);
			else params.set(key, value);
		}
		router.push(`/search?${params.toString()}`);
	}

	return (
		<aside className="flex w-full flex-col gap-6 rounded-xl border border-gray-100 p-5 md:w-64">
			<div>
				<h4 className="mb-2 font-semibold text-gray-800">Loại hình</h4>
				<Radio.Group
					value={type ?? 'all'}
					onChange={(e) =>
						updateParams({ type: e.target.value === 'all' ? null : e.target.value })
					}
					className="flex flex-col gap-1"
				>
					<Radio value="all">Tất cả</Radio>
					<Radio value="hotel">Khách sạn</Radio>
					<Radio value="homestay">Homestay</Radio>
				</Radio.Group>
			</div>

			<div>
				<h4 className="mb-2 font-semibold text-gray-800">Khoảng giá / đêm</h4>
				<Slider
					range
					min={0}
					max={MAX_PRICE}
					step={100_000}
					value={[minPrice, maxPrice]}
					onChangeComplete={([min, max]) =>
						updateParams({
							minPrice: min > 0 ? String(min) : null,
							maxPrice: max < MAX_PRICE ? String(max) : null,
						})
					}
				/>
				<div className="flex justify-between text-xs text-gray-500">
					<span>{formatCurrencyVND(minPrice)}</span>
					<span>{formatCurrencyVND(maxPrice)}</span>
				</div>
			</div>

			<div>
				<h4 className="mb-2 font-semibold text-gray-800">Tiện ích</h4>
				<Checkbox.Group
					value={amenityIds}
					onChange={(values) =>
						updateParams({ amenityIds: values.length ? values.join(',') : null })
					}
					className="flex flex-col gap-1"
				>
					{FILTER_AMENITIES.map((id) => (
						<Checkbox key={id} value={id}>
							{AMENITIES.find((amenity) => amenity.id === id)?.label}
						</Checkbox>
					))}
				</Checkbox.Group>
			</div>
		</aside>
	);
}
