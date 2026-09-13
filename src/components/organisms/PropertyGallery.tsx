'use client';

import { Image } from 'antd';

export function PropertyGallery({ images, name }: { images: string[]; name: string }) {
	return (
		<Image.PreviewGroup>
			<div className="grid h-80 grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-xl md:h-96">
				<div className="col-span-2 row-span-2 h-full">
					<Image
						src={images[0]}
						alt={name}
						className="object-cover"
						classNames={{
							root: 'h-full! w-full!',
							image: 'h-full! w-full! object-cover',
						}}
					/>
				</div>
				{images.slice(1, 5).map((src, index) => (
					<Image
						key={src}
						src={src}
						alt={`${name} ${index + 2}`}
						className="object-cover"
						classNames={{
							root: 'h-full! w-full!',
							image: 'h-full! w-full! object-cover',
						}}
					/>
				))}
			</div>
		</Image.PreviewGroup>
	);
}
