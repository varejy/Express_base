import React, { FC, useEffect, useState } from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { Flex, TimeSelect } from '../src';
import { LocalizationProvider, ruRU } from '@mui/x-date-pickers';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';

const meta: Meta<typeof TimeSelect> = {
	title: 'Inputs/TimeSelect',
	component: TimeSelect,
};

export default meta;

export const Default: StoryObj<typeof TimeSelect> = {
	render: (args) => <Template {...args} />,
};

const Template: FC<TimeSelect.Props> = ({
	...args
}) => {
	const [value, setValue] = useState<TimeSelect.Value>(new Date())

	console.log(`[story] value: ${value}`)

	return (
		<LocalizationProvider
			dateAdapter={AdapterMoment}
			localeText={ruRU.components.MuiLocalizationProvider.defaultProps.localeText}
		>
			<Flex>
				<TimeSelect
					{...args}
					value={value}
					onChange={setValue}
				/>
			</Flex>
		</LocalizationProvider>
	)
}