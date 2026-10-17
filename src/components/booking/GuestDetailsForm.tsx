'use client';

import { useMutation, useQuery } from '@tanstack/react-query';
import { App, Checkbox, Form, Input, Select } from 'antd';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type ReactNode } from 'react';
import { ReservationSummary } from '@/components/booking/ReservationSummary';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Icon, type IconName } from '@/components/ui/Icon';
import { ROUTES } from '@/config/site';
import {
	createReservation,
	getRoomAvailability,
	validatePromotion,
} from '@/repository/reservationRepository';
import type { HomestayInfo, RatePlan, Room } from '@/types/homestay';
import type { Addon, GuestDetails, PaymentMethod, Promotion, StaySearch } from '@/types/reservation';
import { cn } from '@/utils/cn';
import { formatVND } from '@/utils/money';
import { addonAmount, calculateQuote, rateOptionFor } from '@/utils/pricing';
import { nightsBetween, stayToQuery } from '@/utils/stay';

const FORM_ID = 'guest-details';

const COUNTRIES = ['Việt Nam', 'Hàn Quốc', 'Nhật Bản', 'Trung Quốc', 'Hoa Kỳ', 'Úc', 'Pháp', 'Anh', 'Khác'];
const ARRIVAL_TIMES = [
	'Chưa xác định',
	'12:00 – 14:00',
	'14:00 – 15:00',
	'15:00 – 18:00',
	'18:00 – 21:00',
	'Sau 21:00',
];

const PAYMENT_OPTIONS: { value: PaymentMethod; icon: IconName; title: string; note: string }[] = [
	{ value: 'vnpay', icon: 'qr', title: 'QR Code / VNPay', note: 'Quét mã bằng app ngân hàng' },
	{ value: 'card', icon: 'card', title: 'Thẻ tín dụng / ghi nợ', note: 'VISA · Mastercard · JCB' },
	{ value: 'momo', icon: 'wallet', title: 'Ví MoMo', note: 'Thanh toán qua ví điện tử' },
	{ value: 'pay_at_property', icon: 'home', title: 'Thanh toán tại homestay', note: 'Trả khi nhận phòng' },
];

interface FormValues extends Omit<GuestDetails, 'specialRequest'> {
	specialRequest?: string;
	acceptedTerms: boolean;
}

function Block({ step, title, children }: { step: number; title: string; children: ReactNode }) {
	return (
		<section className="flex flex-col gap-5 border border-line bg-white p-6 md:p-8">
			<h2 className="flex items-center gap-3">
				<span className="flex size-7 items-center justify-center rounded-full bg-forest text-[13px] font-bold text-white lining-nums">
					{step}
				</span>
				<span className="font-serif text-[22px] text-forest">{title}</span>
			</h2>
			{children}
		</section>
	);
}

interface GuestDetailsFormProps {
	stay: StaySearch;
	room: Room;
	ratePlan: RatePlan;
	addons: Addon[];
	info: HomestayInfo;
}

export function GuestDetailsForm({ stay, room, ratePlan, addons, info }: GuestDetailsFormProps) {
	const router = useRouter();
	const { message } = App.useApp();
	const [form] = Form.useForm<FormValues>();

	const [addonIds, setAddonIds] = useState<string[]>([]);
	const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('vnpay');
	const [promoInput, setPromoInput] = useState(stay.promo ?? '');
	// undefined = dùng mã từ URL (nếu có); null = khách đã gỡ mã; Promotion = mã khách tự áp dụng
	const [promoOverride, setPromoOverride] = useState<Promotion | null | undefined>(undefined);
	const [promoError, setPromoError] = useState<string | null>(null);

	const nights = nightsBetween(stay.checkIn, stay.checkOut);
	const pricePerNight = rateOptionFor(room, ratePlan).pricePerNight;

	const availability = useQuery({
		queryKey: ['room-availability', room.slug, stay],
		queryFn: async () => (await getRoomAvailability(room.slug, stay)) ?? null,
	});
	const urlPromo = useQuery({
		queryKey: ['promotion', stay.promo, nights],
		queryFn: () => validatePromotion(stay.promo ?? '', nights),
		enabled: Boolean(stay.promo),
		retry: false,
	});

	const promotion = promoOverride === undefined ? urlPromo.data : (promoOverride ?? undefined);
	const visiblePromoError =
		promoError ?? (promoOverride === undefined && urlPromo.error ? urlPromo.error.message : null);
	const selectedAddons = addons.filter((addon) => addonIds.includes(addon.id));
	const quote = calculateQuote({ pricePerNight, nights, addons: selectedAddons, promotion });

	const soldOut =
		availability.data !== undefined &&
		(availability.data === null ||
			availability.data.availableUnits === 0 ||
			!availability.data.fitsGuests);

	const applyPromo = useMutation({
		mutationFn: (code: string) => validatePromotion(code, nights),
		onSuccess: (result) => {
			setPromoOverride(result);
			setPromoError(null);
			message.success(`Đã áp dụng mã ${result.code}`);
		},
		onError: (error) => {
			setPromoOverride(null);
			setPromoError(error.message);
		},
	});

	const submit = useMutation({
		mutationFn: (values: FormValues) =>
			createReservation({
				roomSlug: room.slug,
				ratePlanId: ratePlan.id,
				stay,
				addonIds,
				promoCode: promotion?.code,
				paymentMethod,
				acceptedTerms: values.acceptedTerms,
				guest: {
					title: values.title,
					fullName: values.fullName.trim(),
					email: values.email.trim(),
					phone: values.phone.replace(/[\s.]/g, ''),
					country: values.country,
					arrivalTime: values.arrivalTime,
					specialRequest: values.specialRequest?.trim() || undefined,
				},
			}),
		onSuccess: (reservation) => {
			router.push(
				reservation.status === 'pending_payment'
					? ROUTES.payment(reservation.code)
					: ROUTES.confirmation(reservation.code),
			);
		},
		onError: (error) => message.error(error.message),
	});

	function removePromo() {
		setPromoOverride(null);
		setPromoError(null);
		setPromoInput('');
	}

	const backHref = `${ROUTES.booking}?${stayToQuery(stay)}`;
	const ctaLabel =
		paymentMethod === 'pay_at_property' ? 'Xác nhận đặt phòng' : `Thanh toán ${formatVND(quote.total)}`;

	return (
		<section className="container-site grid gap-8 py-12 lg:grid-cols-[1fr_396px]">
			<div className="flex flex-col gap-6">
				{soldOut && (
					<div className="flex flex-col items-start gap-3 border border-danger/30 bg-danger/5 p-5 text-sm">
						<p className="font-semibold text-danger">
							Phòng {room.name} không còn trống hoặc không phù hợp số khách trong thời gian đã chọn.
						</p>
						<ButtonLink href={backHref} size="sm" variant="outline-dark">
							Chọn phòng khác
						</ButtonLink>
					</div>
				)}

				<Form<FormValues>
					form={form}
					name={FORM_ID}
					layout="vertical"
					requiredMark={false}
					disabled={submit.isPending}
					initialValues={{ title: 'mr', country: 'Việt Nam', arrivalTime: 'Chưa xác định', acceptedTerms: false }}
					onFinish={(values) => submit.mutate(values)}
					onFinishFailed={() => message.warning('Vui lòng kiểm tra lại các thông tin còn thiếu.')}
					className="flex flex-col gap-6"
				>
					<Block step={1} title="Thông tin liên hệ">
						<div className="grid gap-x-5 md:grid-cols-[140px_1fr]">
							<Form.Item<FormValues> label="Danh xưng" name="title">
								<Select options={[{ value: 'mr', label: 'Ông' }, { value: 'ms', label: 'Bà' }]} />
							</Form.Item>
							<Form.Item<FormValues>
								label="Họ và tên *"
								name="fullName"
								rules={[{ required: true, whitespace: true, message: 'Vui lòng nhập họ tên' }]}
							>
								<Input autoComplete="name" placeholder="Nguyễn Văn A" maxLength={80} />
							</Form.Item>
						</div>
						<div className="grid gap-x-5 md:grid-cols-2">
							<Form.Item<FormValues>
								label="Email *"
								name="email"
								rules={[
									{ required: true, message: 'Vui lòng nhập email' },
									{ type: 'email', message: 'Email chưa đúng định dạng' },
								]}
								extra="Xác nhận đặt phòng sẽ được gửi tới email này."
							>
								<Input autoComplete="email" inputMode="email" placeholder="email@domain.com" />
							</Form.Item>
							<Form.Item<FormValues>
								label="Số điện thoại *"
								name="phone"
								rules={[
									{ required: true, message: 'Vui lòng nhập số điện thoại' },
									{
										pattern: /^\+?[\d\s.]{9,16}$/,
										message: 'Số điện thoại chưa hợp lệ',
									},
								]}
							>
								<Input autoComplete="tel" inputMode="tel" placeholder="0912 345 678" />
							</Form.Item>
						</div>
						<div className="grid gap-x-5 md:grid-cols-2">
							<Form.Item<FormValues> label="Quốc gia" name="country">
								<Select options={COUNTRIES.map((value) => ({ value, label: value }))} />
							</Form.Item>
							<Form.Item<FormValues> label="Giờ đến dự kiến" name="arrivalTime">
								<Select options={ARRIVAL_TIMES.map((value) => ({ value, label: value }))} />
							</Form.Item>
						</div>
						<Form.Item<FormValues> label="Yêu cầu đặc biệt" name="specialRequest" className="mb-0!">
							<Input.TextArea
								rows={4}
								maxLength={500}
								showCount
								placeholder="Ví dụ: phòng tầng cao, giường phụ, dị ứng thực phẩm..."
							/>
						</Form.Item>
					</Block>

					<Block step={2} title="Dịch vụ thêm">
						<div className="flex flex-col gap-1">
							{addons.map((addon) => (
								<div key={addon.id} className="flex items-center justify-between gap-4 py-2 text-sm">
									<Checkbox
										checked={addonIds.includes(addon.id)}
										onChange={(event) =>
											setAddonIds((current) =>
												event.target.checked
													? [...current, addon.id]
													: current.filter((id) => id !== addon.id),
											)
										}
									>
										<span className="text-ink">{addon.name}</span>
									</Checkbox>
									<span className="font-semibold text-ink lining-nums">
										{formatVND(addon.price)}
										{addon.unit === 'per_night' ? ' / đêm' : ''}
										{addon.unit === 'per_night' && addonIds.includes(addon.id) && (
											<span className="ml-1 text-xs font-normal text-muted">
												(= {formatVND(addonAmount(addon, nights))})
											</span>
										)}
									</span>
								</div>
							))}
						</div>
					</Block>

					<Block step={3} title="Phương thức thanh toán">
						<div role="radiogroup" aria-label="Phương thức thanh toán" className="grid gap-4 md:grid-cols-2">
							{PAYMENT_OPTIONS.map((option) => {
								const disabled = option.value === 'pay_at_property' && !ratePlan.refundable;
								const active = paymentMethod === option.value;
								return (
									<button
										key={option.value}
										type="button"
										role="radio"
										aria-checked={active}
										disabled={disabled}
										onClick={() => setPaymentMethod(option.value)}
										className={cn(
											'flex items-center gap-3.5 border p-4 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-45',
											active ? 'border-2 border-gold bg-gold/6' : 'border-line hover:border-gold/60',
										)}
									>
										<span
											className={cn(
												'size-5 shrink-0 rounded-full border',
												active ? 'border-[6px] border-gold' : 'border-line',
											)}
										/>
										<Icon name={option.icon} size={24} className="shrink-0 text-gold" />
										<span className="flex flex-col gap-0.5">
											<span className="text-sm font-bold text-ink">{option.title}</span>
											<span className="text-xs text-muted">
												{disabled ? 'Không áp dụng cho gói không hoàn huỷ' : option.note}
											</span>
										</span>
									</button>
								);
							})}
						</div>
						<p className="flex items-start gap-2.5 bg-mist px-4 py-3 text-[13px] leading-[1.6]">
							<Icon name="lock" className="mt-0.5 shrink-0 text-gold" />
							{paymentMethod === 'pay_at_property'
								? 'Bạn thanh toán khi nhận phòng. Lễ tân sẽ liên hệ xác nhận đặt phòng trong vòng 30 phút.'
								: 'Sau khi xác nhận, bạn sẽ được chuyển tới cổng thanh toán bảo mật để hoàn tất. Website không lưu thông tin thẻ của bạn.'}
						</p>
					</Block>

					<Form.Item<FormValues>
						name="acceptedTerms"
						valuePropName="checked"
						className="mb-0!"
						rules={[
							{
								validator: (_, value) =>
									value
										? Promise.resolve()
										: Promise.reject(new Error('Vui lòng đồng ý để tiếp tục')),
							},
						]}
					>
						<Checkbox>
							Tôi đồng ý với{' '}
							<Link href={`${ROUTES.policy}#dat-phong`} target="_blank" className="text-gold underline">
								Điều khoản đặt phòng
							</Link>
							,{' '}
							<Link href={`${ROUTES.policy}#huy-phong`} target="_blank" className="text-gold underline">
								Chính sách huỷ phòng
							</Link>{' '}
							và cho phép xử lý thông tin cá nhân theo{' '}
							<Link href={`${ROUTES.policy}#bao-mat`} target="_blank" className="text-gold underline">
								Chính sách bảo mật
							</Link>
							.
						</Checkbox>
					</Form.Item>

					<div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
						<ButtonLink href={backHref} variant="outline-dark">
							Quay lại
						</ButtonLink>
						<Button type="submit" disabled={submit.isPending || soldOut}>
							{submit.isPending ? 'Đang xử lý…' : ctaLabel}
						</Button>
					</div>
				</Form>
			</div>

			<ReservationSummary
				roomName={room.name}
				roomImage={room.images[0]}
				ratePlanName={ratePlan.name}
				ratePlanNote={ratePlan.description}
				checkIn={stay.checkIn}
				checkOut={stay.checkOut}
				checkInTime={info.checkInTime}
				checkOutTime={info.checkOutTime}
				adults={stay.adults}
				childCount={stay.children}
				quote={quote}
				footer={
					<div className="flex flex-col gap-4">
						{promotion ? (
							<p className="flex items-center justify-between bg-success/8 px-3 py-2.5 text-sm">
								<span className="flex items-center gap-2 text-success">
									<Icon name="gift" />
									{promotion.label}
								</span>
								<button type="button" onClick={removePromo} className="text-xs text-muted underline">
									Gỡ mã
								</button>
							</p>
						) : (
							<div className="flex flex-col gap-1.5">
								<label htmlFor="promo-code" className="text-xs font-semibold text-ink">
									Mã ưu đãi
								</label>
								<div className="flex gap-2">
									<Input
										id="promo-code"
										value={promoInput}
										onChange={(event) => setPromoInput(event.target.value.toUpperCase())}
										placeholder="Nhập mã"
										maxLength={20}
									/>
									<Button
										variant="outline-dark"
										size="sm"
										disabled={!promoInput.trim() || applyPromo.isPending}
										onClick={() => applyPromo.mutate(promoInput)}
									>
										Áp dụng
									</Button>
								</div>
								{visiblePromoError && <p className="text-xs text-danger">{visiblePromoError}</p>}
							</div>
						)}
						<Button type="submit" form={FORM_ID} block disabled={submit.isPending || soldOut}>
							{submit.isPending ? 'Đang xử lý…' : ctaLabel}
						</Button>
						<p className="flex items-center justify-center gap-2 text-xs text-muted">
							<Icon name="lock" size={14} />
							Thanh toán bảo mật SSL 256-bit
						</p>
					</div>
				}
			/>
		</section>
	);
}
