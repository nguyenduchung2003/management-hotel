import { formatCurrencyVND } from '@/utils/format';

interface PriceTagProps {
	amount: number;
	suffix?: string;
	className?: string;
}

export function PriceTag({ amount, suffix, className }: PriceTagProps) {
	return (
		<span className={className}>
			<span className="font-semibold text-rose-600">{formatCurrencyVND(amount)}</span>
			{suffix && <span className="text-gray-500 text-sm"> {suffix}</span>}
		</span>
	);
}
