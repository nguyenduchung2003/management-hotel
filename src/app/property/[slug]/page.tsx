import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPropertyBySlug, getReviewsByProperty } from '@/repository/propertyRepository';
import { PropertyGallery } from '@/components/organisms/PropertyGallery';
import { PropertyBookingPanel } from '@/components/organisms/PropertyBookingPanel';
import { AmenityList } from '@/components/molecules/AmenityList';
import { ReviewItem } from '@/components/molecules/ReviewItem';
import { RatingStars } from '@/components/atoms/RatingStars';

interface PropertyDetailPageProps {
	params: Promise<{ slug: string }>;
}

export default async function PropertyDetailPage({ params }: PropertyDetailPageProps) {
	const { slug } = await params;
	const property = await getPropertyBySlug(slug);

	if (!property) {
		notFound();
	}

	const reviews = await getReviewsByProperty(property.id);

	return (
		<div className="mx-auto max-w-6xl px-4 py-8">
			<nav className="mb-3 flex flex-wrap items-center gap-1 text-xs text-gray-500">
				<Link href="/" className="hover:text-rose-600">
					Trang chủ
				</Link>
				<span>/</span>
				<Link
					href={`/search?city=${encodeURIComponent(property.city)}`}
					className="hover:text-rose-600"
				>
					{property.city}
				</Link>
				<span>/</span>
				<span className="text-gray-700">{property.name}</span>
			</nav>

			<h1 className="text-2xl font-bold text-gray-900">{property.name}</h1>
			<div className="mt-1 flex items-center gap-3 text-sm text-gray-500">
				<span>{property.address}</span>
				<RatingStars rating={property.rating} reviewCount={property.reviewCount} />
			</div>

			<div className="mt-5">
				<PropertyGallery images={property.images} name={property.name} />
			</div>

			<div className="mt-8 max-w-3xl">
				<section>
					<h2 className="text-lg font-semibold text-gray-900">Giới thiệu</h2>
					<p className="mt-2 text-sm leading-relaxed text-gray-700">
						{property.description}
					</p>
					<p className="mt-2 text-xs text-gray-500">
						Nhận phòng {property.checkInTime} · Trả phòng {property.checkOutTime}
					</p>
					<p className="mt-1 text-xs text-gray-500">{property.cancellationPolicy}</p>
				</section>

				<section className="mt-6">
					<h2 className="text-lg font-semibold text-gray-900">Tiện ích</h2>
					<AmenityList amenityIds={property.amenityIds} className="mt-3" />
				</section>

				<section className="mt-6">
					<h2 className="text-lg font-semibold text-gray-900">Đánh giá từ khách</h2>
					<div className="mt-3">
						{reviews.length === 0 ? (
							<p className="text-sm text-gray-500">Chưa có đánh giá nào.</p>
						) : (
							reviews.map((review) => <ReviewItem key={review.id} review={review} />)
						)}
					</div>
				</section>
			</div>

			<section className="mt-8">
				<h2 className="mb-3 text-lg font-semibold text-gray-900">Chọn phòng</h2>
				<PropertyBookingPanel propertyId={property.id} roomTypes={property.roomTypes} />
			</section>
		</div>
	);
}
