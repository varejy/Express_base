import React, { FC, useState } from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { Flex, TimeInput } from '../src';
import { LocalizationProvider, ruRU } from '@mui/x-date-pickers';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';

const meta: Meta<typeof TimeInput> = {
	title: 'Inputs/TimeInput',
	component: TimeInput,
};

export default meta;

export const Default: StoryObj<typeof TimeInput> = {
	render: (args) => <Template {...args} />
};

const Template: FC<TimeInput.Props> = ({
	...args
}) => {
	const [value, setValue] = useState<TimeInput.Value>(new Date())

	console.log(`[story] value: ${value}`)

	return (
		<LocalizationProvider
			dateAdapter={AdapterMoment}
			localeText={ruRU.components.MuiLocalizationProvider.defaultProps.localeText}
		>
			<Flex>
				<TimeInput
					{...args}
					value={value}
					onChange={setValue}
				/>
			</Flex>
		</LocalizationProvider>
	)
}