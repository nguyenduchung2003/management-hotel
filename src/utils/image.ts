/** Ảnh mock từ picsum — thay bằng ảnh thật của homestay (đặt trong /public/images) khi có. */
export function photo(seed: string, width = 1200, height = 800): string {
	return `https://picsum.photos/seed/${seed}/${width}/${height}`;
}
