'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { subscribeNewsletter } from '@/repository/inquiryRepository';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterForm() {
	const [email, setEmail] = useState('');
	const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'invalid'>('idle');

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (!EMAIL_PATTERN.test(email.trim())) {
			setStatus('invalid');
			return;
		}
		setStatus('loading');
		await subscribeNewsletter(email.trim());
		setStatus('done');
		setEmail('');
	}

	if (status === 'done') {
		return <p className="text-sm text-gold">Cảm ơn bạn! Ưu đãi sẽ sớm được gửi tới email của bạn.</p>;
	}

	return (
		<form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
			<label htmlFor="newsletter-email" className="sr-only">
				Email nhận ưu đãi
			</label>
			<input
				id="newsletter-email"
				type="email"
				value={email}
				onChange={(event) => setEmail(event.target.value)}
				placeholder="Email của bạn"
				className="border border-white/30 bg-transparent px-3.5 py-3 text-sm text-white placeholder:text-white/60 focus:border-gold focus:outline-none"
			/>
			{status === 'invalid' && <p className="text-xs text-[#f2b8a9]">Email chưa đúng định dạng.</p>}
			<Button type="submit" size="sm" block disabled={status === 'loading'}>
				{status === 'loading' ? 'Đang gửi…' : 'Đăng ký'}
			</Button>
		</form>
	);
}
