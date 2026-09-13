import { getProperties } from '@/repository/propertyRepository';
import { PropertyCard } from '@/components/molecules/PropertyCard';
import { SearchFilters } from '@/components/organisms/SearchFilters';
import { SearchBar } from '@/components/molecules/SearchBar';
import type { AmenityId, PropertyType } from '@/types/property';

interface SearchPageProps {
	searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
	const params = await searchParams;

	const city = typeof params.city === 'string' ? params.city : undefined;
	const type = typeof params.type === 'string' ? (params.type as PropertyType) : undefined;
	const guests = params.guests ? Number(params.guests) : undefined;
	const checkIn = typeof params.checkIn === 'string' ? params.checkIn : undefined;
	const checkOut = typeof params.checkOut === 'string' ? params.checkOut : undefined;
	const minPrice = params.minPrice ? Number(params.minPrice) : undefined;
	const maxPrice = params.maxPrice ? Number(params.maxPrice) : undefined;
	const amenityIds =
		typeof params.amenityIds === 'string'
			? (params.amenityIds.split(',').filter(Boolean) as AmenityId[])
			: undefined;

	const properties = await getProperties({
		city,
		type,
		guests,
		minPrice,
		maxPrice,
		amenityIds,
	});

	return (
		<div className="mx-auto max-w-6xl px-4 py-8">
			<SearchBar
				initialCity={city}
				initialGuests={guests}
				initialCheckIn={checkIn}
				initialCheckOut={checkOut}
				className="mb-8"
			/>

			<div className="flex flex-col gap-6 md:flex-row">
				<SearchFilters />

				<div className="flex-1">
					<p className="mb-4 text-sm text-gray-500">Tìm thấy {properties.length} chỗ ở</p>
					{properties.length === 0 ? (
						<div className="rounded-xl border border-dashed border-gray-200 py-16 text-center text-gray-500">
							Không tìm thấy chỗ ở phù hợp, hãy thử điều chỉnh bộ lọc.
						</div>
					) : (
						<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
							{properties.map((property) => (
								<PropertyCard key={property.id} property={property} />
							))}
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
