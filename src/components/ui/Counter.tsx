'use client';

import { Icon } from '@/components/ui/Icon';

interface CounterProps {
	label: string;
	hint?: string;
	value: number;
	min: number;
	max: number;
	onChange: (value: number) => void;
}

export function Counter({ label, hint, value, min, max, onChange }: CounterProps) {
	const buttonClass =
		'flex size-9 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-40';

	return (
		<div className="flex items-center justify-between gap-6 py-2">
			<div>
				<p className="font-semibold text-ink">{label}</p>
				{hint && <p className="text-xs text-muted">{hint}</p>}
			</div>
			<div className="flex items-center gap-3">
				<button
					type="button"
					className={buttonClass}
					onClick={() => onChange(value - 1)}
					disabled={value <= min}
					aria-label={`Giảm ${label.toLowerCase()}`}
				>
					<Icon name="minus" size={14} />
				</button>
				<span className="w-5 text-center font-semibold text-ink lining-nums" aria-live="polite">
					{value}
				</span>
				<button
					type="button"
					className={buttonClass}
					onClick={() => onChange(value + 1)}
					disabled={value >= max}
					aria-label={`Tăng ${label.toLowerCase()}`}
				>
					<Icon name="plus" size={14} />
				</button>
			</div>
		</div>
	);
}
