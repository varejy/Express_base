import React, { FC, useState } from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { Calendar, Column, Row } from '../src';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';

const meta: Meta<typeof Calendar> = {
	title: 'Inputs/Calendar',
	component: Calendar,
};

export default meta;

export const Default: StoryObj<typeof Calendar> = {
	render: (args) => <Template {...args} />,
	args: {
		locale: {
			moment: 'ru',
			submitButton: 'ок',
			cancelButton: 'отмена',
			todayButton: 'сегодня',
		}
	}
};

const Template: FC<Calendar.Props> = ({
	...args
}) => {
	const [value, setValue] = useState<Date | undefined>(new Date())
	const [submittedValue, setSubmittedValue] = useState<Date | undefined>()

	console.log(`[story] value:`, value)

	return (
		<LocalizationProvider
			dateAdapter={AdapterMoment}
			locale="ru"
		>
			<Row gaps="20px*" sizes="auto! 1fr">
				<Calendar
					{...args}
					value={value}
					onChange={setValue}
					onSubmit={setSubmittedValue}
				/>

				<Column>
					<div>onChange value: {String(value)}</div>
					<div>onSubmit value: {String(submittedValue)}</div>
				</Column>
			</Row>
		</LocalizationProvider>
	)
}