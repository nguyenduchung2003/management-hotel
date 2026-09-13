import type { Amenity } from '@/types/property';

export const AMENITIES: Amenity[] = [
	{ id: 'wifi', label: 'Wifi miễn phí' },
	{ id: 'parking', label: 'Bãi đỗ xe' },
	{ id: 'pool', label: 'Hồ bơi' },
	{ id: 'breakfast', label: 'Bữa sáng miễn phí' },
	{ id: 'air-conditioner', label: 'Điều hòa' },
	{ id: 'kitchen', label: 'Bếp riêng' },
	{ id: 'washer', label: 'Máy giặt' },
	{ id: 'pet-friendly', label: 'Cho phép thú cưng' },
	{ id: 'bbq', label: 'Khu vực BBQ' },
	{ id: 'gym', label: 'Phòng gym' },
	{ id: 'front-desk-24h', label: 'Lễ tân 24h' },
	{ id: 'view', label: 'View đẹp' },
];

export function getAmenityLabel(id: string): string {
	return AMENITIES.find((amenity) => amenity.id === id)?.label ?? id;
}
