export default function Loading() {
	return (
		<div className="flex min-h-[60vh] items-center justify-center" role="status" aria-label="Đang tải">
			<span className="size-10 animate-spin rounded-full border-2 border-line border-t-gold" />
		</div>
	);
}
