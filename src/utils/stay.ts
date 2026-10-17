import dayjs from 'dayjs';
import 'dayjs/locale/vi';
import type { StaySearch } from '@/types/reservation';

export const DATE_FORMAT = 'YYYY-MM-DD';
export const MAX_ADULTS = 6;
export const MAX_CHILDREN = 4;

type RawParams = Record<string, string | string[] | undefined>;

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function first(value: string | string[] | undefined): string | undefined {
	return Array.isArray(value) ? value[0] : value;
}

function clampInt(value: string | undefined, min: number, max: number, fallback: number): number {
	const parsed = Number.parseInt(value ?? '', 10);
	if (Number.isNaN(parsed)) return fallback;
	return Math.min(max, Math.max(min, parsed));
}

function parseDate(value: string | undefined): dayjs.Dayjs | null {
	if (!value || !ISO_DATE.test(value)) return null;
	const date = dayjs(value);
	return date.isValid() ? date : null;
}

export function defaultStay(): StaySearch {
	const today = dayjs().startOf('day');
	return {
		checkIn: today.add(1, 'day').format(DATE_FORMAT),
		checkOut: today.add(3, 'day').format(DATE_FORMAT),
		adults: 2,
		children: 0,
	};
}

/** Đọc & chuẩn hoá tham số lưu trú từ URL; giá trị sai sẽ rơi về mặc định. */
export function parseStaySearch(params: RawParams): StaySearch {
	const fallback = defaultStay();
	const today = dayjs().startOf('day');

	let checkIn = parseDate(first(params.checkIn));
	if (!checkIn || checkIn.isBefore(today)) checkIn = dayjs(fallback.checkIn);

	let checkOut = parseDate(first(params.checkOut));
	if (!checkOut || !checkOut.isAfter(checkIn)) checkOut = checkIn.add(1, 'day');

	const promo = first(params.promo)?.trim().toUpperCase().slice(0, 20);

	return {
		checkIn: checkIn.format(DATE_FORMAT),
		checkOut: checkOut.format(DATE_FORMAT),
		adults: clampInt(first(params.adults), 1, MAX_ADULTS, fallback.adults),
		children: clampInt(first(params.children), 0, MAX_CHILDREN, fallback.children),
		...(promo ? { promo } : {}),
	};
}

export function stayToQuery(stay: StaySearch, extra: Record<string, string> = {}): string {
	const params = new URLSearchParams({
		checkIn: stay.checkIn,
		checkOut: stay.checkOut,
		adults: String(stay.adults),
		children: String(stay.children),
		...extra,
	});
	if (stay.promo) params.set('promo', stay.promo);
	return params.toString();
}

export function nightsBetween(checkIn: string, checkOut: string): number {
	return Math.max(1, dayjs(checkOut).diff(dayjs(checkIn), 'day'));
}

/** "2026-11-20" → "T6, 20/11/2026" */
export function formatStayDate(isoDate: string): string {
	return dayjs(isoDate).locale('vi').format('dd, DD/MM/YYYY').replace(/^./, (c) => c.toUpperCase());
}

export function guestLabel(adults: number, children: number): string {
	return children > 0 ? `${adults} người lớn, ${children} trẻ em` : `${adults} người lớn`;
}
