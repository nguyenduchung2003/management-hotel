import type { Metadata } from 'next';
import { GalleryGrid } from '@/components/gallery/GalleryGrid';
import { PageHero } from '@/components/layout/PageHero';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getGallery } from '@/repository/contentRepository';
import { getHomestayInfo } from '@/repository/homestayRepository';
import { photo } from '@/utils/image';

export const metadata: Metadata = {
	title: 'Thư viện ảnh',
	description: 'Khám phá từng góc nhỏ của homestay qua ống kính.',
};

export default async function GalleryPage() {
	const [images, info] = await Promise.all([getGallery(), getHomestayInfo()]);

	return (
		<>
			<PageHero
				title="Thư viện ảnh"
				subtitle={`Khám phá từng góc nhỏ của ${info.name} qua ống kính.`}
				image={photo('hs-gallery-hero', 1920, 1040)}
			/>
			<section className="container-site py-16 lg:py-24">
				<GalleryGrid images={images} />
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
						<Photo src={photo('hs-video-cover', 2400, 1120)} alt="" sizes="(min-width: 1232px) 1200px, 100vw" />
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
