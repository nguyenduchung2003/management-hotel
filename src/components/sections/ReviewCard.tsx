import { Photo } from '@/components/ui/Photo';
import { Stars } from '@/components/ui/Stars';
import type { Review } from '@/types/homestay';

export function ReviewCard({ review }: { review: Review }) {
	const initial = review.author.replace('@', '').charAt(0).toUpperCase();

	return (
		<article className="relative flex h-[380px] flex-col items-center justify-center overflow-hidden bg-forest p-7 text-center text-white">
			<Photo src={review.image} alt="" sizes="(min-width: 1024px) 282px, 80vw" />
			<div className="absolute inset-0 bg-black/50" />
			<div className="relative flex flex-col items-center gap-3.5">
				<span className="flex size-14 items-center justify-center rounded-full bg-gold font-serif text-[22px] font-bold">
					{initial}
				</span>
				<p className="text-sm font-bold">{review.author}</p>
				<Stars count={review.rating} />
				<blockquote className="font-serif text-base italic leading-normal">“{review.content}”</blockquote>
				<p className="text-[11px] uppercase tracking-[0.2em] text-white/70">{review.source}</p>
			</div>
		</article>
	);
}
