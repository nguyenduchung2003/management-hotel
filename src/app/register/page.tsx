'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Alert, Button, Form, Input } from 'antd';
import { useAuth } from '@/hooks/useAuth';

interface RegisterFormValues {
	fullName: string;
	email: string;
	phone: string;
	password: string;
	confirmPassword: string;
}

function RegisterContent() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const { register, isLoggingIn } = useAuth();
	const [error, setError] = useState<string | null>(null);

	async function handleSubmit(values: RegisterFormValues) {
		setError(null);
		try {
			await register({
				fullName: values.fullName,
				email: values.email,
				phone: values.phone,
				password: values.password,
			});
			router.push(searchParams.get('redirect') ?? '/');
		} catch (err) {
			setError(err instanceof Error ? err.message : 'Đăng ký thất bại');
		}
	}

	return (
		<div className="mx-auto max-w-md px-4 py-16">
			<h1 className="text-2xl font-bold text-gray-900">Đăng ký tài khoản</h1>
			<p className="mt-1 text-sm text-gray-500">
				Đây là đăng ký giả lập cho bản demo, chưa kết nối hệ thống xác thực thật.
			</p>

			<Form layout="vertical" className="mt-6" onFinish={handleSubmit}>
				<Form.Item
					name="fullName"
					label="Họ và tên"
					rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}
				>
					<Input placeholder="Nguyễn Văn A" />
				</Form.Item>

				<Form.Item
					name="email"
					label="Email"
					rules={[
						{ required: true, message: 'Vui lòng nhập email' },
						{ type: 'email', message: 'Email không hợp lệ' },
					]}
				>
					<Input placeholder="ban@example.com" />
				</Form.Item>

				<Form.Item
					name="phone"
					label="Số điện thoại di động"
					rules={[{ required: true, message: 'Vui lòng nhập số điện thoại' }]}
				>
					<Input placeholder="09xxxxxxxx" />
				</Form.Item>

				<Form.Item
					name="password"
					label="Mật khẩu"
					rules={[
						{ required: true, message: 'Vui lòng nhập mật khẩu' },
						{ min: 6, message: 'Mật khẩu tối thiểu 6 ký tự' },
					]}
					hasFeedback
				>
					<Input.Password placeholder="••••••" />
				</Form.Item>

				<Form.Item
					name="confirmPassword"
					label="Nhập lại mật khẩu"
					dependencies={['password']}
					hasFeedback
					rules={[
						{ required: true, message: 'Vui lòng nhập lại mật khẩu' },
						({ getFieldValue }) => ({
							validator(_, value) {
								if (!value || getFieldValue('password') === value)
									return Promise.resolve();
								return Promise.reject(new Error('Mật khẩu nhập lại không khớp'));
							},
						}),
					]}
				>
					<Input.Password placeholder="••••••" />
				</Form.Item>

				{error && <Alert type="error" title={error} showIcon className="mb-4" />}

				<Button type="primary" htmlType="submit" size="large" loading={isLoggingIn} block>
					Đăng ký
				</Button>
			</Form>

			<p className="mt-4 text-center text-sm text-gray-500">
				Đã có tài khoản?{' '}
				<Link href="/login" className="text-rose-600 hover:underline">
					Đăng nhập
				</Link>
			</p>
		</div>
	);
}

export default function RegisterPage() {
	return (
		<Suspense>
			<RegisterContent />
		</Suspense>
	);
}
