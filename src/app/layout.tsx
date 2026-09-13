import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import '@/styles/globals.css';
import { Providers } from '@/config/providers';
import { SiteHeader } from '@/components/organisms/SiteHeader';
import { SiteFooter } from '@/components/organisms/SiteFooter';
import { FloatingContact } from '@/components/organisms/FloatingContact';

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
});

export const metadata: Metadata = {
	title: 'QuanLyKhachSan — Đặt phòng khách sạn & homestay',
	description: 'Nền tảng đặt phòng khách sạn và homestay trên khắp Việt Nam.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
	return (
		<html lang="vi" className={`${geistSans.variable} ${geistMono.variable}`}>
			<body className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
				<Providers>
					<SiteHeader />
					<main className="flex-1">{children}</main>
					<SiteFooter />
					<FloatingContact />
				</Providers>
			</body>
		</html>
	);
}
