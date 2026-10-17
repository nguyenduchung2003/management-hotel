'use client';

import { useMutation } from '@tanstack/react-query';
import { App, Checkbox, DatePicker, Form, Input, Select } from 'antd';
import dayjs, { type Dayjs } from 'dayjs';
import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { ROUTES, SITE } from '@/config/site';
import { sendInquiry } from '@/repository/inquiryRepository';
import { DATE_FORMAT } from '@/utils/stay';

interface ContactValues {
	fullName: string;
	phone: string;
	email?: string;
	date?: Dayjs;
	topic: string;
	message: string;
	consent: boolean;
}

interface ContactFormProps {
	topics: string[];
	defaultTopic?: string;
	defaultMessage?: string;
	source?: 'contact' | 'service' | 'offer';
	submitLabel?: string;
}

export function ContactForm({
	topics,
	defaultTopic,
	defaultMessage,
	source = 'contact',
	submitLabel = 'Gửi tin nhắn',
}: ContactFormProps) {
	const { message } = App.useApp();
	const [form] = Form.useForm<ContactValues>();
	const [sentId, setSentId] = useState<string | null>(null);

	const send = useMutation({
		mutationFn: (values: ContactValues) =>
			sendInquiry(
				{
					fullName: values.fullName.trim(),
					phone: values.phone.replace(/[\s.]/g, ''),
					email: values.email?.trim() || undefined,
					date: values.date?.format(DATE_FORMAT),
					topic: values.topic,
					message: values.message.trim(),
					consent: values.consent,
				},
				source,
			),
		onSuccess: (result) => {
			setSentId(result.id);
			form.resetFields();
		},
		onError: (error) => message.error(error.message),
	});

	if (sentId) {
		return (
			<div className="flex flex-col items-center gap-4 py-8 text-center" role="status">
				<span className="flex size-16 items-center justify-center rounded-full bg-gold/12 text-gold">
					<Icon name="check" size={30} strokeWidth={2.2} />
				</span>
				<p className="font-serif text-2xl text-forest">Cảm ơn bạn!</p>
				<p className="max-w-sm text-sm">
					{SITE.name} đã nhận được yêu cầu (mã <b className="lining-nums">{sentId}</b>) và sẽ liên hệ lại
					trong vòng 30 phút.
				</p>
				<Button variant="outline-dark" size="sm" onClick={() => setSentId(null)}>
					Gửi yêu cầu khác
				</Button>
			</div>
		);
	}

	return (
		<Form<ContactValues>
			form={form}
			layout="vertical"
			requiredMark={false}
			disabled={send.isPending}
			initialValues={{ topic: defaultTopic ?? topics[0], message: defaultMessage, consent: false }}
			onFinish={(values) => send.mutate(values)}
		>
			<div className="grid gap-x-4 md:grid-cols-2">
				<Form.Item<ContactValues>
					label="Họ và tên *"
					name="fullName"
					rules={[{ required: true, whitespace: true, message: 'Vui lòng nhập họ tên' }]}
				>
					<Input autoComplete="name" placeholder="Nguyễn Văn A" maxLength={80} />
				</Form.Item>
				<Form.Item<ContactValues>
					label="Số điện thoại *"
					name="phone"
					rules={[
						{ required: true, message: 'Vui lòng nhập số điện thoại' },
						{ pattern: /^\+?[\d\s.]{9,16}$/, message: 'Số điện thoại chưa hợp lệ' },
					]}
				>
					<Input autoComplete="tel" inputMode="tel" placeholder="0912 345 678" />
				</Form.Item>
				<Form.Item<ContactValues>
					label="Email"
					name="email"
					rules={[{ type: 'email', message: 'Email chưa đúng định dạng' }]}
				>
					<Input autoComplete="email" inputMode="email" placeholder="email@domain.com" />
				</Form.Item>
				<Form.Item<ContactValues> label="Ngày dự kiến" name="date">
					<DatePicker
						format="DD/MM/YYYY"
						inputReadOnly
						className="w-full"
						disabledDate={(date) => date.isBefore(dayjs().startOf('day'))}
					/>
				</Form.Item>
			</div>
			<Form.Item<ContactValues> label="Chủ đề" name="topic">
				<Select options={topics.map((topic) => ({ value: topic, label: topic }))} />
			</Form.Item>
			<Form.Item<ContactValues>
				label="Lời nhắn *"
				name="message"
				rules={[{ required: true, whitespace: true, message: 'Vui lòng nhập nội dung' }]}
			>
				<Input.TextArea rows={5} maxLength={1000} showCount placeholder="Nội dung bạn muốn gửi..." />
			</Form.Item>
			<Form.Item<ContactValues>
				name="consent"
				valuePropName="checked"
				rules={[
					{
						validator: (_, value) =>
							value ? Promise.resolve() : Promise.reject(new Error('Vui lòng đồng ý để gửi yêu cầu')),
					},
				]}
			>
				<Checkbox>
					Tôi đồng ý để {SITE.name} liên hệ và xử lý thông tin theo{' '}
					<Link href={`${ROUTES.policy}#bao-mat`} target="_blank" className="text-gold underline">
						Chính sách bảo mật
					</Link>
					.
				</Checkbox>
			</Form.Item>
			<Button type="submit" disabled={send.isPending}>
				{send.isPending ? 'Đang gửi…' : submitLabel}
			</Button>
		</Form>
	);
}
