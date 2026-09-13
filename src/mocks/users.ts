import type { User } from '@/types/user';

export interface MockAccount {
	user: User;
	password: string;
}

export const MOCK_ACCOUNTS: MockAccount[] = [
	{
		user: {
			id: 'u1',
			fullName: 'Nguyễn Văn An',
			email: 'an.nguyen@example.com',
			phone: '0901234567',
			avatar: 'https://i.pravatar.cc/150?u=nguyen-van-an',
		},
		password: '123456',
	},
	{
		user: {
			id: 'u2',
			fullName: 'Trần Thị Bích',
			email: 'bich.tran@example.com',
			phone: '0912345678',
			avatar: 'https://i.pravatar.cc/150?u=tran-thi-bich',
		},
		password: '123456',
	},
];
