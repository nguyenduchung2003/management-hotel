import dayjs from 'dayjs';
import type { RatePlan, Room } from '@/types/homestay';
import type { Addon, BookingQuote, Promotion, QuoteLine, RateOption } from '@/types/reservation';
import { formatVND } from '@/utils/money';
import { DATE_FORMAT } from '@/utils/stay';

// Tính giá phía FE chỉ để hiển thị; khi có BE, số tiền cuối cùng phải do BE tính và trả về.

function roundToThousand(value: number): number {
	return Math.round(value / 1000) * 1000;
}

export function rateOptionFor(room: Room, ratePlan: RatePlan): RateOption {
	return {
		ratePlan,
		pricePerNight: roundToThousand(room.basePrice * ratePlan.priceFactor),
		listPrice: room.listPrice,
	};
}

export function addonAmount(addon: Addon, nights: number): number {
	return addon.unit === 'per_night' ? addon.price * nights : addon.price;
}

export function promotionError(promotion: Promotion | undefined, nights: number): string | null {
	if (!promotion) return 'Mã ưu đãi không tồn tại hoặc đã hết hạn.';
	if (nights < promotion.minNights) {
		return `Mã ${promotion.code} áp dụng cho kỳ lưu trú từ ${promotion.minNights} đêm.`;
	}
	return null;
}

export function calculateQuote(input: {
	pricePerNight: number;
	nights: number;
	addons: Addon[];
	promotion?: Promotion;
}): BookingQuote {
	const { pricePerNight, nights, addons, promotion } = input;
	const roomSubtotal = pricePerNight * nights;

	const lines: QuoteLine[] = [
		{ label: `${formatVND(pricePerNight)} × ${nights} đêm`, amount: roomSubtotal },
	];

	let addonsTotal = 0;
	for (const addon of addons) {
		const amount = addonAmount(addon, nights);
		addonsTotal += amount;
		lines.push({ label: addon.name, amount });
	}

	let discount = 0;
	if (promotion && !promotionError(promotion, nights)) {
		discount =
			promotion.type === 'percent'
				? roundToThousand((roomSubtotal * promotion.value) / 100)
				: Math.min(promotion.value, roomSubtotal);
		lines.push({ label: `Ưu đãi (${promotion.code})`, amount: -discount });
	}

	return {
		nights,
		pricePerNight,
		roomSubtotal,
		addonsTotal,
		discount,
		total: roomSubtotal + addonsTotal - discount,
		lines,
	};
}

export function freeCancelDeadline(checkIn: string, ratePlan: RatePlan): string | null {
	if (ratePlan.freeCancelDays === null) return null;
	return dayjs(checkIn).subtract(ratePlan.freeCancelDays, 'day').format(DATE_FORMAT);
}
