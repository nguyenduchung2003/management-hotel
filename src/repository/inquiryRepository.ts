import { fail, readStorage, respond, writeStorage } from '@/repository/mockClient';
import type { ContactInquiry } from '@/types/reservation';

const INQUIRY_KEY = 'hs_inquiries';
const NEWSLETTER_KEY = 'hs_newsletter';

interface StoredInquiry extends ContactInquiry {
	id: string;
	source: 'contact' | 'service' | 'offer';
	createdAt: string;
}

// POST /api/inquiries
export function sendInquiry(
	input: ContactInquiry,
	source: StoredInquiry['source'] = 'contact',
): Promise<{ id: string }> {
	if (!input.consent) return fail('Vui lòng đồng ý với chính sách bảo mật để gửi yêu cầu.');

	const id = `INQ-${Date.now().toString(36).toUpperCase()}`;
	const all = readStorage<StoredInquiry[]>(INQUIRY_KEY, []);
	writeStorage(INQUIRY_KEY, [{ ...input, id, source, createdAt: new Date().toISOString() }, ...all]);
	return respond({ id }, 500);
}

// POST /api/newsletter
export function subscribeNewsletter(email: string): Promise<{ email: string }> {
	const all = readStorage<string[]>(NEWSLETTER_KEY, []);
	if (!all.includes(email)) writeStorage(NEWSLETTER_KEY, [...all, email]);
	return respond({ email }, 400);
}
