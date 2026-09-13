'use client';

import { useState, type ReactNode } from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ConfigProvider } from 'antd';
import viVN from 'antd/locale/vi_VN';
import dayjs from 'dayjs';
import 'dayjs/locale/vi';
import { store } from '@/stores/store';
import { AntdRegistry } from '@ant-design/nextjs-registry';

dayjs.locale('vi');

export function Providers({ children }: { children: ReactNode }) {
	const [queryClient] = useState(() => new QueryClient());

	return (
		<ReduxProvider store={store}>
			<QueryClientProvider client={queryClient}>
				<AntdRegistry>
					<ConfigProvider locale={viVN}>{children}</ConfigProvider>
				</AntdRegistry>
			</QueryClientProvider>
		</ReduxProvider>
	);
}
