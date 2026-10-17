'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useSyncExternalStore } from 'react';
import { Logo } from '@/components/layout/Logo';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { HERO_ROUTES, NAV_ITEMS, ROUTES } from '@/config/site';
import type { HomestayInfo } from '@/types/homestay';
import { cn } from '@/utils/cn';

function subscribeScroll(callback: () => void) {
	window.addEventListener('scroll', callback, { passive: true });
	return () => window.removeEventListener('scroll', callback);
}
const getScrolled = () => window.scrollY > 40;
const getServerScrolled = () => false;

function isActive(pathname: string, href: string) {
	return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader({ info }: { info: HomestayInfo }) {
	const pathname = usePathname();
	const scrolled = useSyncExternalStore(subscribeScroll, getScrolled, getServerScrolled);
	const [menuOpen, setMenuOpen] = useState(false);

	const overHero = HERO_ROUTES.includes(pathname);
	const solid = !overHero || scrolled || menuOpen;
	const closeMenu = () => setMenuOpen(false);

	return (
		<>
			<header
				className={cn(
					'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
					solid
						? 'bg-white text-ink shadow-[0_2px_12px_rgba(0,0,0,0.08)]'
						: 'bg-transparent text-white',
				)}
			>
				<div
					className={cn(
						'border-b',
						solid ? 'border-line' : 'border-white/15',
						scrolled ? 'hidden' : 'hidden lg:block',
					)}
				>
					<div className="container-site flex items-center justify-between py-2.5 text-xs">
						<div className="flex items-center gap-7">
							<a href={info.phoneHref} className="flex items-center gap-1.5 hover:text-gold">
								<Icon name="phone" size={14} className="text-gold" />
								<span className="lining-nums">{info.phone}</span>
							</a>
							<a
								href={`mailto:${info.email}`}
								className="flex items-center gap-1.5 hover:text-gold"
							>
								<Icon name="mail" size={14} className="text-gold" />
								{info.email}
							</a>
							<span className="flex items-center gap-1.5">
								<Icon name="pin" size={14} className="text-gold" />
								{info.address}
							</span>
						</div>
						<Link href={ROUTES.manageBooking} className="hover:text-gold">
							Quản lý đặt phòng
						</Link>
					</div>
				</div>

				<div className="container-site flex items-center justify-between gap-6 py-4">
					<Logo tone={solid ? 'dark' : 'light'} onClick={closeMenu} />

					<nav className="hidden items-center gap-7 xl:flex" aria-label="Điều hướng chính">
						{NAV_ITEMS.map((item) => (
							<Link
								key={item.href}
								href={item.href}
								className={cn(
									'text-xs font-semibold uppercase tracking-[0.06em] transition-colors hover:text-gold',
									isActive(pathname, item.href) && 'text-gold',
								)}
							>
								{item.label}
							</Link>
						))}
					</nav>

					<div className="flex items-center gap-4">
						{/* Ẩn/hiện ở thẻ bọc: tránh xung đột `hidden` với `inline-flex` sẵn có của nút */}
						<span className="hidden sm:block">
							<ButtonLink href={ROUTES.booking} size="sm">
								Đặt phòng
							</ButtonLink>
						</span>
						<button
							type="button"
							className="flex size-10 items-center justify-center xl:hidden"
							onClick={() => setMenuOpen((open) => !open)}
							aria-expanded={menuOpen}
							aria-controls="mobile-menu"
							aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
						>
							<Icon name={menuOpen ? 'close' : 'menu'} size={26} />
						</button>
					</div>
				</div>

				{menuOpen && (
					<nav
						id="mobile-menu"
						className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-line bg-white xl:hidden"
						aria-label="Menu di động"
					>
						<div className="container-site flex flex-col py-4">
							{NAV_ITEMS.map((item) => (
								<Link
									key={item.href}
									href={item.href}
									onClick={closeMenu}
									className={cn(
										'border-b border-line py-3.5 text-sm font-semibold uppercase tracking-[0.06em]',
										isActive(pathname, item.href) ? 'text-gold' : 'text-ink',
									)}
								>
									{item.label}
								</Link>
							))}
							<Link
								href={ROUTES.manageBooking}
								onClick={closeMenu}
								className="border-b border-line py-3.5 text-sm font-semibold uppercase tracking-[0.06em] text-ink"
							>
								Quản lý đặt phòng
							</Link>
							<ButtonLink href={ROUTES.booking} onClick={closeMenu} block className="mt-5">
								Đặt phòng ngay
							</ButtonLink>
							<a
								href={info.phoneHref}
								className="mt-4 flex items-center justify-center gap-2 text-sm text-ink"
							>
								<Icon name="phone" size={16} className="text-gold" />
								<span className="lining-nums">{info.phone}</span>
							</a>
						</div>
					</nav>
				)}
			</header>
			{!overHero && <div aria-hidden="true" className="h-[76px] lg:h-[113px]" />}
		</>
	);
}
