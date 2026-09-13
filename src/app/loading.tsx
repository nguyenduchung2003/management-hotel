'use client';

import React from 'react';
import { Spin } from 'antd';

const Loading = () => {
	return (
		<Spin>
			<div className="bg-white min-w-[100wv] min-h-screen" />
		</Spin>
	);
};

export default Loading;
