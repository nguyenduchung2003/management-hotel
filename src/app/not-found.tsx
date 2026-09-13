// The not-found file is used to render UI when the notFound function
// is thrown within a route segment. Along with serving a custom UI,
// Next.js will also return a 404 HTTP status code.
'use client';
import React from 'react';
import { Button, Result } from 'antd';
import { useRouter } from 'next/navigation';

export default function NotFound() {
	const router = useRouter();
	return (
		<Result
			status="404"
			title="404"
			subTitle="Trang bạn truy cập không tồn tại."
			extra={
				<Button type="primary" onClick={() => router.push('/')}>
					Quay về trang chủ
				</Button>
			}
		/>
	);
}
