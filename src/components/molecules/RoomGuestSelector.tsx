'use client';

import { Popover } from 'antd';
import { TeamOutlined } from '@ant-design/icons';

export interface RoomGuestValue {
	rooms: number;
	adults: number;
	children: number;
}

interface CounterRowProps {
	label: string;
	hint?: string;
	value: number;
	min: number;
	onChange: (value: number) => void;
}

function CounterRow({ label, hint, value, min, onChange }: CounterRowProps) {
	return (
		<div className="flex items-center justify-between py-2">
			<div>
				<p className="text-sm text-gray-800">{label}</p>
				{hint && <p className="text-xs text-gray-400">{hint}</p>}
			</div>
			<div className="flex items-center gap-3">
				<button
					type="button"
					onClick={() => onChange(Math.max(min, value - 1))}
					disabled={value <= min}
					className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-300 text-gray-600 disabled:cursor-not-allowed disabled:opacity-40"
				>
					−
				</button>
				<span className="w-4 text-center text-sm font-medium">{value}</span>
				<button
					type="button"
					onClick={() => onChange(value + 1)}
					className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-300 text-gray-600"
				>
					+
				</button>
			</div>
		</div>
	);
}

interface RoomGuestSelectorProps {
	value: RoomGuestValue;
	onChange: (value: RoomGuestValue) => void;
	className?: string;
}

export function RoomGuestSelector({ value, onChange, className }: RoomGuestSelectorProps) {
	const content = (
		<div className="w-72 divide-y divide-gray-100">
			<CounterRow
				label="Phòng"
				value={value.rooms}
				min={1}
				onChange={(rooms) => onChange({ ...value, rooms })}
			/>
			<CounterRow
				label="Người Lớn"
				hint="Từ 17 tuổi"
				value={value.adults}
				min={1}
				onChange={(adults) => onChange({ ...value, adults })}
			/>
			<CounterRow
				label="Trẻ em"
				hint="Từ 0 - 16 tuổi"
				value={value.children}
				min={0}
				onChange={(children) => onChange({ ...value, children })}
			/>
			<p className="pt-2 text-xs text-gray-500">
				Đặt đoàn từ 10 phòng –{' '}
				<a href="tel:19001870" className="text-blue-600 hover:underline">
					Liên hệ
				</a>
			</p>
		</div>
	);

	return (
		<Popover content={content} trigger="click" placement="bottomLeft">
			<button
				type="button"
				className={`flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-left hover:border-gray-300 ${className ?? ''}`}
			>
				<TeamOutlined className="text-gray-400" />
				<span className="leading-tight">
					<span className="block text-sm font-medium text-gray-800">
						{value.rooms} Phòng
					</span>
					<span className="block text-xs text-gray-500">
						{value.adults} người lớn, {value.children} trẻ em
					</span>
				</span>
			</button>
		</Popover>
	);
}
