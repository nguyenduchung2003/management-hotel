import type { Metadata } from 'next';
import { Playfair_Display, Raleway } from 'next/font/google';
import '@/styles/globals.css';
import { Providers } from '@/config/providers';
import { SITE } from '@/config/site';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { FloatingContact } from '@/components/layout/FloatingContact';
import { getHomestayInfo } from '@/repository/homestayRepository';

const playfair = Playfair_Display({
	variable: '--font-playfair',
	subsets: ['latin', 'vietnamese'],
	style: ['normal', 'italic'],
});

const raleway = Raleway({
	variable: '--font-raleway',
	subsets: ['latin', 'vietnamese'],
});

export const metadata: Metadata = {
	title: {
		default: `${SITE.name} — Boutique Homestay giữa lòng phố cổ Hà Nội`,
		template: `%s | ${SITE.name}`,
	},
	description: SITE.description,
};

export default async function RootLayout({ children }: LayoutProps<'/'>) {
	const info = await getHomestayInfo();

	return (
		<html lang="vi" className={`${playfair.variable} ${raleway.variable}`}>
			<body className="flex min-h-screen flex-col">
				<Providers>
					<SiteHeader info={info} />
					<main className="flex-1">{children}</main>
					<SiteFooter info={info} />
					<FloatingContact info={info} />
				</Providers>
			</body>
		</html>
	);
}
