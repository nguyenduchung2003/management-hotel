import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { RoomBookingWidget } from '@/components/rooms/RoomBookingWidget';
import { RoomGallery } from '@/components/rooms/RoomGallery';
import { RoomCard } from '@/components/sections/RoomCard';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Stars } from '@/components/ui/Stars';
import { ROUTES } from '@/config/site';
import { getHomestayInfo } from '@/repository/homestayRepository';
import { getAmenities, getRatePlans, getRoomBySlug, getRooms } from '@/repository/roomRepository';

// Slug ngoài danh sách build → 404 thật. Khi phòng do BE quản lý: bỏ dòng này và dùng `revalidate`.
export const dynamicParams = false;

export async function generateStaticParams() {
	const rooms = await getRooms();
	return rooms.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata(props: PageProps<'/phong/[slug]'>): Promise<Metadata> {
	const { slug } = await props.params;
	const room = await getRoomBySlug(slug);
	return room ? { title: room.name, description: room.summary } : {};
}

export default async function RoomDetailPage(props: PageProps<'/phong/[slug]'>) {
	const { slug } = await props.params;
	const [room, amenities, ratePlans, rooms, info] = await Promise.all([
		getRoomBySlug(slug),
		getAmenities(),
		getRatePlans(),
		getRooms(),
		getHomestayInfo(),
	]);
	if (!room) notFound();

	const roomAmenities = amenities.filter((amenity) => room.amenityIds.includes(amenity.id));
	const otherRooms = rooms.filter((item) => item.id !== room.id).slice(0, 3);
	const facts = [
		{ icon: 'area', label: 'Diện tích', value: `${room.areaM2} m²` },
		{
			icon: 'users',
			label: 'Sức chứa',
			value: `${room.maxAdults} người lớn${room.maxChildren ? ` + ${room.maxChildren} trẻ em` : ''}`,
		},
		{ icon: 'bed', label: 'Giường', value: room.bedType },
		{ icon: 'eye', label: 'Hướng nhìn', value: room.view },
	] as const;
	const policies = [
		['Nhận phòng', `Từ ${info.checkInTime} (nhận sớm tuỳ tình trạng phòng)`],
		['Trả phòng', `Trước ${info.checkOutTime}`],
		['Huỷ phòng', 'Gói linh hoạt: miễn phí huỷ trước 3 ngày. Gói không hoàn huỷ: không hỗ trợ huỷ.'],
		['Trẻ em', 'Dưới 6 tuổi ở miễn phí khi dùng giường có sẵn'],
		['Giấy tờ', 'Xuất trình CCCD / Hộ chiếu khi nhận phòng'],
		['Hút thuốc', 'Không hút thuốc trong phòng'],
	];

	return (
		<>
			<nav aria-label="Breadcrumb" className="bg-mist">
				<ol className="container-site flex flex-wrap items-center gap-2 py-4 text-xs text-muted">
					<li>
						<Link href="/" className="hover:text-gold">
							Trang chủ
						</Link>
					</li>
					<li aria-hidden="true">/</li>
					<li>
						<Link href={ROUTES.rooms} className="hover:text-gold">
							Phòng & Suite
						</Link>
					</li>
					<li aria-hidden="true">/</li>
					<li aria-current="page" className="font-semibold text-ink">
						{room.name}
					</li>
				</ol>
			</nav>

			<section className="container-site flex flex-col gap-6 pt-10">
				<div className="flex flex-col gap-2.5">
					<p className="eyebrow">Hạng phòng</p>
					<h1 className="font-serif text-4xl text-forest md:text-5xl">{room.name}</h1>
					<p className="flex items-center gap-2.5 text-[13px] font-semibold text-ink lining-nums">
						<Stars />
						{info.rating} · {info.reviewCount.toLocaleString('vi-VN')}+ đánh giá
					</p>
				</div>
				<RoomGallery name={room.name} images={room.images} />
			</section>

			<section className="container-site grid gap-12 py-14 lg:grid-cols-[1fr_396px] lg:py-16">
				<div className="flex flex-col gap-10">
					<ul className="grid grid-cols-2 border border-line md:grid-cols-4">
						{facts.map((fact) => (
							<li
								key={fact.label}
								className="flex flex-col gap-1.5 border-line p-5 odd:border-r md:border-r md:last:border-r-0 nth-[-n+2]:border-b md:nth-[-n+2]:border-b-0"
							>
								<Icon name={fact.icon} size={22} className="text-gold" />
								<span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
									{fact.label}
								</span>
								<span className="text-sm font-semibold text-ink lining-nums">{fact.value}</span>
							</li>
						))}
					</ul>

					<div className="flex flex-col gap-3.5">
						<h2 className="font-serif text-[26px] text-forest">Mô tả phòng</h2>
						{room.description.map((paragraph) => (
							<p key={paragraph} className="text-[15px] leading-[1.75]">
								{paragraph}
							</p>
						))}
					</div>

					<div className="flex flex-col gap-5">
						<h2 className="font-serif text-[26px] text-forest">Tiện nghi</h2>
						<ul className="grid gap-x-4 gap-y-4 sm:grid-cols-2 md:grid-cols-3">
							{roomAmenities.map((amenity) => (
								<li key={amenity.id} className="flex items-center gap-2.5 text-sm text-ink">
									<Icon name={amenity.icon} size={20} className="shrink-0 text-gold" />
									{amenity.label}
								</li>
							))}
						</ul>
					</div>

					<div className="flex flex-col gap-3">
						<h2 className="font-serif text-[26px] text-forest">Chính sách phòng</h2>
						<dl>
							{policies.map(([term, detail]) => (
								<div
									key={term}
									className="grid gap-1 border-b border-line py-3.5 text-sm sm:grid-cols-[180px_1fr] sm:gap-6"
								>
									<dt className="font-semibold text-ink">{term}</dt>
									<dd className="lining-nums">{detail}</dd>
								</div>
							))}
						</dl>
					</div>
				</div>

				<div>
					<RoomBookingWidget room={room} ratePlans={ratePlans} />
				</div>
			</section>

			<section className="bg-mist py-20">
				<div className="container-site flex flex-col gap-12">
					<SectionHeading
						eyebrow="Gợi ý"
						title="Các phòng khác"
						align="left"
						action={
							<ButtonLink href={ROUTES.rooms} variant="outline-dark" className="self-start md:self-auto">
								Xem tất cả
							</ButtonLink>
						}
					/>
					<div className="grid gap-6 md:grid-cols-3">
						{otherRooms.map((item) => (
							<RoomCard key={item.id} room={item} />
						))}
					</div>
				</div>
			</section>
		</>
	);
}
