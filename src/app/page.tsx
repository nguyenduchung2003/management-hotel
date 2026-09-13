import Image from 'next/image';
import Link from 'next/link';
import { getFeaturedDestinations, getFeaturedProperties } from '@/repository/propertyRepository';
import { SearchBar } from '@/components/molecules/SearchBar';
import { PropertyCard } from '@/components/molecules/PropertyCard';
import { DestinationCard } from '@/components/molecules/DestinationCard';

export default async function HomePage() {
	const [featuredProperties, destinations] = await Promise.all([
		getFeaturedProperties(6),
		Promise.resolve(getFeaturedDestinations()),
	]);

	return (
		<div>
			<section className="relative flex h-[420px] flex-col justify-center overflow-hidden text-white sm:h-[480px]">
				<Image
					src="https://picsum.photos/seed/vietnam-coast-hero/1920/1080"
					alt="Bãi biển Việt Nam"
					fill
					unoptimized
					priority
					className="object-cover"
				/>
				<div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-black/10" />

				<div className="relative mx-auto w-full max-w-6xl px-4">
					<h1 className="text-3xl font-bold sm:text-4xl">
						Trải nghiệm kỳ nghỉ tuyệt vời
					</h1>
					<p className="mt-2 text-white/90">
						Khách sạn &amp; homestay được tuyển chọn trên khắp Việt Nam — giá tốt nhất
					</p>
				</div>
			</section>

			<div className="relative z-10 mx-auto -mt-10 w-full max-w-6xl px-4 sm:-mt-12">
				<SearchBar />
			</div>

			<section className="mx-auto max-w-6xl px-4 py-10">
				<h2 className="mb-4 text-xl font-semibold text-gray-900">Điểm đến nổi bật</h2>
				<div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
					{destinations.map((destination) => (
						<DestinationCard key={destination.city} destination={destination} />
					))}
				</div>
			</section>

			<section className="mx-auto max-w-6xl px-4 pb-16">
				<div className="mb-4 flex items-center justify-between">
					<h2 className="text-xl font-semibold text-gray-900">Được yêu thích nhất</h2>
					<Link
						href="/search"
						className="text-sm font-medium text-rose-600 hover:underline"
					>
						Xem tất cả
					</Link>
				</div>
				<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
					{featuredProperties.map((property) => (
						<PropertyCard key={property.id} property={property} />
					))}
				</div>
			</section>
		</div>
	);
}
