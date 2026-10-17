'use client';

import { useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { App as AntdApp, ConfigProvider, type ThemeConfig } from 'antd';
import viVN from 'antd/locale/vi_VN';
import dayjs from 'dayjs';
import 'dayjs/locale/vi';
import { AntdRegistry } from '@ant-design/nextjs-registry';

dayjs.locale('vi');

const theme: ThemeConfig = {
	token: {
		colorPrimary: '#BF882E',
		colorLink: '#BF882E',
		colorText: '#333333',
		colorBorder: '#DEE2E6',
		borderRadius: 0,
		controlHeight: 46,
		fontFamily: 'var(--font-raleway), system-ui, sans-serif',
		fontSize: 14,
	},
};

export function Providers({ children }: { children: ReactNode }) {
	const [queryClient] = useState(
		() => new QueryClient({ defaultOptions: { queries: { refetchOnWindowFocus: false } } }),
	);

	return (
		<QueryClientProvider client={queryClient}>
			<AntdRegistry layer>
				<ConfigProvider locale={viVN} theme={theme}>
					<AntdApp>{children}</AntdApp>
				</ConfigProvider>
			</AntdRegistry>
		</QueryClientProvider>
	);
}
