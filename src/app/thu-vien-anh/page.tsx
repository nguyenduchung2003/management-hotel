import type { Metadata } from 'next';
import { GalleryGrid } from '@/components/gallery/GalleryGrid';
import { PageHero } from '@/components/layout/PageHero';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getGallery, getSiteImages } from '@/repository/contentRepository';
import { getHomestayInfo } from '@/repository/homestayRepository';

export const metadata: Metadata = {
	title: 'Thư viện ảnh',
	description: 'Khám phá từng góc nhỏ của homestay qua ống kính.',
};

export default async function GalleryPage() {
	const [gallery, info, images] = await Promise.all([getGallery(), getHomestayInfo(), getSiteImages()]);

	return (
		<>
			<PageHero
				title="Thư viện ảnh"
				subtitle={`Khám phá từng góc nhỏ của ${info.name} qua ống kính.`}
				image={images.galleryHero}
			/>
			<section className="container-site py-16 lg:py-24">
				<GalleryGrid images={gallery} />
			</section>
			<section className="bg-mist py-20">
				<div className="container-site flex flex-col gap-12">
					<SectionHeading eyebrow="Video" title={`Một ngày tại ${info.name}`} />
					<a
						href={info.social.youtube}
						target="_blank"
						rel="noreferrer"
						className="group relative flex aspect-[1200/560] items-center justify-center overflow-hidden bg-forest"
						aria-label="Xem video giới thiệu trên YouTube"
					>
						<Photo src={images.galleryVideoCover} alt="" sizes="(min-width: 1232px) 1200px, 100vw" />
						<span className="absolute inset-0 bg-black/30" />
						<span className="relative flex size-20 items-center justify-center rounded-full bg-gold text-white transition-transform group-hover:scale-110 md:size-24">
							<Icon name="play" size={36} />
						</span>
					</a>
				</div>
			</section>
		</>
	);
}
