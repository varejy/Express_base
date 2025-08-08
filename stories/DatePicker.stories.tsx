import React, { FC, useEffect, useState } from 'react';
import { Meta, StoryObj } from '@storybook/react';
import DatePicker from '../src/components/DatePicker';
import Flex from '../src/components/Flex';
import { LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment'

const meta: Meta<typeof DatePicker> = {
	title: 'Inputs/DatePicker',
	component: DatePicker,
};

export default meta;

export const Default: StoryObj<typeof DatePicker> = {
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

const Template: FC<DatePicker.Props> = ({
	...args
}) => {
	const [value, setValue] = useState<DatePicker.Value>(new Date())

	console.log(`[story] value: ${value}`)

	return (
		<LocalizationProvider dateAdapter={AdapterMoment}>
			<Flex>
				<DatePicker
					{...args}
					value={value}
					onChange={setValue}
				/>
			</Flex>
		</LocalizationProvider>
	)
}