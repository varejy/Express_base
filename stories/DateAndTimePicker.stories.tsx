import React, { FC, useState } from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { DateAndTimePicker } from '../src';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';

const meta: Meta<typeof DateAndTimePicker> = {
	title: 'Inputs/DateAndTimePicker',
	component: DateAndTimePicker,
};

export default meta;

export const Default: StoryObj<typeof DateAndTimePicker> = {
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

const Template: FC<DateAndTimePicker.Props> = ({
	...args
}) => {
	const [value, setValue] = useState<Date | undefined>(new Date())

	console.log(`[story] value:`, value)

	return (
		<LocalizationProvider
			dateAdapter={AdapterMoment}
			locale="ru"
		>
			<DateAndTimePicker
				{...args}

				value={value}
				onChange={setValue}
			/>
		</LocalizationProvider>
	)
}