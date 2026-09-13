import { MOCK_ACCOUNTS, type MockAccount } from '@/mocks/users';
import type { User } from '@/types/user';

const REGISTERED_ACCOUNTS_KEY = 'qlks_registered_accounts';
const ACCESS_TOKEN_TTL_MS = 30 * 24 * 60 * 60 * 1000;

export interface AuthTokens {
	user: User;
	accessToken: string;
	refreshToken: string;
}

function delay<T>(value: T, ms = 200): Promise<T> {
	return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

function readRegisteredAccounts(): MockAccount[] {
	if (typeof window === 'undefined') return [];
	try {
		const raw = window.localStorage.getItem(REGISTERED_ACCOUNTS_KEY);
		return raw ? (JSON.parse(raw) as MockAccount[]) : [];
	} catch {
		return [];
	}
}

function writeRegisteredAccounts(accounts: MockAccount[]): void {
	if (typeof window === 'undefined') return;
	window.localStorage.setItem(REGISTERED_ACCOUNTS_KEY, JSON.stringify(accounts));
}

function findAllAccounts(): MockAccount[] {
	return [...MOCK_ACCOUNTS, ...readRegisteredAccounts()];
}

function issueTokens(user: User): { accessToken: string; refreshToken: string } {
	const payload = { user, exp: Date.now() + ACCESS_TOKEN_TTL_MS };
	const accessToken = btoa(encodeURIComponent(JSON.stringify(payload)));
	const refreshToken = `rt_${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
	return { accessToken, refreshToken };
}

export function decodeAccessToken(token: string): User | undefined {
	try {
		const payload = JSON.parse(decodeURIComponent(atob(token))) as { user: User; exp: number };
		if (payload.exp < Date.now()) return undefined;
		return payload.user;
	} catch {
		return undefined;
	}
}

export async function login(email: string, password: string): Promise<AuthTokens> {
	const account = findAllAccounts().find(
		(item) => item.user.email.toLowerCase() === email.trim().toLowerCase(),
	);

	if (!account || account.password !== password) {
		throw new Error('Email hoặc mật khẩu không đúng. (Gợi ý: dùng tài khoản demo bên dưới)');
	}

	return delay({ user: account.user, ...issueTokens(account.user) }, 500);
}

export interface RegisterInput {
	fullName: string;
	email: string;
	phone: string;
	password: string;
}

export async function register(input: RegisterInput): Promise<AuthTokens> {
	const emailTaken = findAllAccounts().some(
		(item) => item.user.email.toLowerCase() === input.email.trim().toLowerCase(),
	);

	if (emailTaken) {
		throw new Error('Email này đã được đăng ký, vui lòng đăng nhập.');
	}

	const user: User = {
		id: `u_${Date.now().toString(36)}`,
		fullName: input.fullName,
		email: input.email.trim(),
		phone: input.phone,
		avatar: `https://i.pravatar.cc/150?u=${encodeURIComponent(input.email)}`,
	};

	const accounts = readRegisteredAccounts();
	writeRegisteredAccounts([...accounts, { user, password: input.password }]);

	return delay({ user, ...issueTokens(user) }, 500);
}
