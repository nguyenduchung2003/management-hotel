'use client';

import Link from 'next/link';
import { Avatar, Button, Dropdown } from 'antd';
import { DownOutlined, HomeOutlined, UserOutlined } from '@ant-design/icons';
import { useAuth } from '@/hooks/useAuth';

export function SiteHeader() {
	const { user, hydrated, logout } = useAuth();

	return (
		<header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
			<div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
				<Link href="/" className="flex items-center gap-2 text-lg font-bold text-rose-600">
					<HomeOutlined />
					QuanLyKhachSan
				</Link>

				<nav className="hidden items-center gap-6 text-sm font-medium text-gray-700 md:flex">
					<Link href="/" className="hover:text-rose-600">
						Trang chủ
					</Link>
					<Link href="/search" className="hover:text-rose-600">
						Tìm chỗ ở
					</Link>
					{user && (
						<Link href="/account/bookings" className="hover:text-rose-600">
							Đặt chỗ của tôi
						</Link>
					)}
				</nav>

				<div>
					{!hydrated ? null : user ? (
						<Dropdown
							menu={{
								items: [
									{
										key: 'bookings',
										label: (
											<Link href="/account/bookings">Đặt chỗ của tôi</Link>
										),
									},
									{ key: 'logout', label: 'Đăng xuất', onClick: logout },
								],
							}}
						>
							<button className="flex items-center gap-2 rounded-full border border-gray-200 px-2 py-1">
								<Avatar src={user.avatar} icon={<UserOutlined />} size="small" />
								<span className="hidden text-sm font-medium sm:inline">
									{user.fullName}
								</span>
								<DownOutlined className="text-xs text-gray-400" />
							</button>
						</Dropdown>
					) : (
						<div className="flex items-center gap-3">
							<Link
								href="/register"
								className="hidden text-sm font-medium text-gray-700 hover:text-rose-600 sm:inline"
							>
								Đăng ký
							</Link>
							<Link href="/login">
								<Button type="primary">Đăng nhập</Button>
							</Link>
						</div>
					)}
				</div>
			</div>
		</header>
	);
}
