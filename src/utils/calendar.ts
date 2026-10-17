import { SITE } from '@/config/site';
import type { Reservation } from '@/types/reservation';

function escapeIcs(value: string): string {
	return value.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;').replace(/\n/g, '\\n');
}

/** Tải file .ics để khách thêm kỳ lưu trú vào lịch (Google/Apple/Outlook). */
export function downloadReservationIcs(reservation: Reservation, address: string): void {
	const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
	const lines = [
		'BEGIN:VCALENDAR',
		'VERSION:2.0',
		'PRODID:-//Homestay//Booking//VI',
		'BEGIN:VEVENT',
		`UID:${reservation.code}@homestay`,
		`DTSTAMP:${stamp}`,
		`DTSTART;VALUE=DATE:${reservation.checkIn.replace(/-/g, '')}`,
		`DTEND;VALUE=DATE:${reservation.checkOut.replace(/-/g, '')}`,
		`SUMMARY:${escapeIcs(`Lưu trú tại ${SITE.name} – ${reservation.roomName}`)}`,
		`LOCATION:${escapeIcs(address)}`,
		`DESCRIPTION:${escapeIcs(`Mã đặt phòng ${reservation.code}`)}`,
		'END:VEVENT',
		'END:VCALENDAR',
	];

	const url = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' }));
	const link = document.createElement('a');
	link.href = url;
	link.download = `${reservation.code}.ics`;
	link.click();
	URL.revokeObjectURL(url);
}
