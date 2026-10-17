'use client';

import { cn } from '@/utils/cn';

interface FilterTabsProps<T extends string> {
	options: { value: T; label: string }[];
	value: T;
	onChange: (value: T) => void;
	label: string;
}

export function FilterTabs<T extends string>({ options, value, onChange, label }: FilterTabsProps<T>) {
	return (
		<div role="tablist" aria-label={label} className="flex flex-wrap gap-2">
			{options.map((option) => {
				const active = option.value === value;
				return (
					<button
						key={option.value}
						type="button"
						role="tab"
						aria-selected={active}
						onClick={() => onChange(option.value)}
						className={cn(
							'px-5 py-2.5 text-[13px] font-semibold transition-colors',
							active
								? 'bg-forest text-white'
								: 'border border-line text-ink hover:border-forest',
						)}
					>
						{option.label}
					</button>
				);
			})}
		</div>
	);
}
