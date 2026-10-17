import type { ReactNode } from 'react';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/utils/cn';

const STEPS = ['Chọn phòng', 'Thông tin & thanh toán', 'Xác nhận'];

/** current = 4 nghĩa là đã hoàn tất cả 3 bước. */
export function Stepper({ current, children }: { current: 1 | 2 | 3 | 4; children?: ReactNode }) {
	return (
		<div className="no-print bg-mist">
			<div className="container-site flex flex-col items-center gap-7 py-7">
				<ol className="flex items-center gap-3 md:gap-4" aria-label="Các bước đặt phòng">
					{STEPS.map((label, index) => {
						const step = index + 1;
						const done = step < current;
						const active = step === current;
						return (
							<li key={label} className="flex items-center gap-3 md:gap-4">
								<span className="flex items-center gap-2.5" aria-current={active ? 'step' : undefined}>
									<span
										className={cn(
											'flex size-9 items-center justify-center rounded-full text-sm font-bold lining-nums',
											done || active ? 'bg-gold text-white' : 'border border-line bg-white text-muted',
										)}
									>
										{done ? <Icon name="check" strokeWidth={2.4} /> : step}
									</span>
									<span
										className={cn(
											'hidden text-sm sm:inline',
											active ? 'font-bold text-ink' : done ? 'font-semibold text-ink' : 'font-semibold text-muted',
										)}
									>
										{label}
									</span>
								</span>
								{index < STEPS.length - 1 && (
									<span aria-hidden="true" className={cn('h-px w-8 md:w-20', done ? 'bg-gold' : 'bg-line')} />
								)}
							</li>
						);
					})}
				</ol>
				{children}
			</div>
		</div>
	);
}
