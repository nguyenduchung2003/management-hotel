'use client';

import { FacebookFilled } from '@ant-design/icons';

const CONTACT_HREF = 'https://www.ivivu.com/';

export function FloatingContact() {
	return (
		<div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
			<a
				href={CONTACT_HREF}
				target="_blank"
				rel="noopener noreferrer"
				aria-label="Liên hệ qua Facebook"
				className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1877F2] text-2xl text-white shadow-lg transition-transform hover:scale-105"
			>
				<FacebookFilled />
			</a>
			<a
				href={CONTACT_HREF}
				target="_blank"
				rel="noopener noreferrer"
				aria-label="Liên hệ qua Zalo"
				className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0068FF] text-sm font-bold text-white shadow-lg transition-transform hover:scale-105"
			>
				Zalo
			</a>
		</div>
	);
}
