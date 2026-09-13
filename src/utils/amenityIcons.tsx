import {
	CarOutlined,
	ClockCircleOutlined,
	CloudOutlined,
	CoffeeOutlined,
	DropboxOutlined,
	EnvironmentOutlined,
	FireOutlined,
	HeartOutlined,
	ShopOutlined,
	ThunderboltOutlined,
	ToolOutlined,
	WifiOutlined,
} from '@ant-design/icons';
import type { AmenityId } from '@/types/property';

export const AMENITY_ICONS: Record<AmenityId, React.ComponentType> = {
	wifi: WifiOutlined,
	parking: CarOutlined,
	pool: DropboxOutlined,
	breakfast: CoffeeOutlined,
	'air-conditioner': CloudOutlined,
	kitchen: ShopOutlined,
	washer: ToolOutlined,
	'pet-friendly': HeartOutlined,
	bbq: FireOutlined,
	gym: ThunderboltOutlined,
	'front-desk-24h': ClockCircleOutlined,
	view: EnvironmentOutlined,
};
