const GUEST_ID_KEY = 'qlks_guest_id';

export function getOrCreateGuestId(): string {
	if (typeof window === 'undefined') return 'guest';

	const existing = window.localStorage.getItem(GUEST_ID_KEY);
	if (existing) return existing;

	const guestId = `guest_${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
	window.localStorage.setItem(GUEST_ID_KEY, guestId);
	return guestId;
}
