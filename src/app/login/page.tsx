'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Alert, Button, Form, Input } from 'antd';
import { MOCK_ACCOUNTS } from '@/mocks/users';
import { useAuth } from '@/hooks/useAuth';

interface LoginFormValues {
	email: string;
	password: string;
}

function LoginContent() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const { login, isLoggingIn } = useAuth();
	const [error, setError] = useState<string | null>(null);

	async function handleSubmit(values: LoginFormValues) {
		setError(null);
		try {
			await login(values.email, values.password);
			router.push(searchParams.get('redirect') ?? '/');
		} catch (err) {
			setError(err instanceof Error ? err.message : 'Đăng nhập thất bại');
		}
	}

	return (
		<div className="mx-auto max-w-md px-4 py-16">
			<h1 className="text-2xl font-bold text-gray-900">Đăng nhập</h1>
			<p className="mt-1 text-sm text-gray-500">
				Đây là đăng nhập giả lập cho bản demo, chưa kết nối hệ thống xác thực thật.
			</p>

			<Form layout="vertical" className="mt-6" onFinish={handleSubmit}>
				<Form.Item
					name="email"
					label="Email"
					rules={[{ required: true, message: 'Vui lòng nhập email' }]}
				>
					<Input placeholder="an.nguyen@example.com" />
				</Form.Item>

				<Form.Item
					name="password"
					label="Mật khẩu"
					rules={[{ required: true, message: 'Vui lòng nhập mật khẩu' }]}
				>
					<Input.Password placeholder="••••••" />
				</Form.Item>

				{error && <Alert type="error" title={error} showIcon className="mb-4" />}

				<Button type="primary" htmlType="submit" size="large" loading={isLoggingIn} block>
					Đăng nhập
				</Button>
			</Form>

			<div className="mt-6 rounded-lg bg-gray-50 p-4 text-sm text-gray-600">
				<p className="font-medium text-gray-800">Tài khoản demo:</p>
				{MOCK_ACCOUNTS.map((account) => (
					<p key={account.user.email}>
						{account.user.email} / {account.password}
					</p>
				))}
			</div>

			<p className="mt-4 text-center text-sm text-gray-500">
				Chưa có tài khoản?{' '}
				<Link href="/register" className="text-rose-600 hover:underline">
					Đăng ký
				</Link>
			</p>
		</div>
	);
}

export default function LoginPage() {
	return (
		<Suspense>
			<LoginContent />
		</Suspense>
	);
}
