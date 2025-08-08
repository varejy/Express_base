import React, { FC, useMemo, useState } from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { OrderSelect, Flex, Option, Row, Button } from '../src';
import { LocalizationProvider, ruRU } from '@mui/x-date-pickers';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';
import styled from 'styled-components';

const meta: Meta<typeof OrderSelect> = {
	title: 'Inputs/OrderSelect',
	component: OrderSelect,
};

export default meta;

export const Default: StoryObj<typeof OrderSelect<string>> = {
	render: (args) => <Template {...args} />,
};

const StyledOrderSelect = styled(OrderSelect)`
	background-color: pink;
` as typeof OrderSelect

const Template: FC<OrderSelect.Props<string>> = ({
	...args
}) => {
	const options = useMemo<Option<string>[]>(() => {
		return Array(5)
			.fill(null)
			.map((_, i) => ({
				key: i,
				label: `Option #${i + 1}`,
				value: String.fromCharCode('A'.charCodeAt(0) + i)
			}))
	}, [])

	const [value, setValue] = useState<OrderSelect.Value>(
		options.map(option => option.key.toString())
	)

	return (
		<LocalizationProvider
			dateAdapter={AdapterMoment}
			localeText={ruRU.components.MuiLocalizationProvider.defaultProps.localeText}
		>
			<Flex>
				order select:
				<OrderSelect
					{...args}
					options={options}
					value={value}
					onChange={setValue}
				/>

				styled order select:
				<StyledOrderSelect
					{...args}
					options={options}
					value={value}
					onChange={setValue}
				/>

				order select with custom rendered content:
				<OrderSelect
					{...args}
					options={options}
					value={value}
					onChange={setValue}
					renderRow={(option, index, providedProps) => (
						<Row {...providedProps.rootProps}>
							<Row
								gaps="5px*"
								justify="center"
								align="center"
								style={{
									backgroundColor: 'cornsilk',
									padding: '5px',
								}}
							>
								<Row>Custom Rendered Option #{index + 1}</Row>

								<Row {...providedProps.dragHandleProps}>
									{">>> Draggable Area <<<"}
								</Row>

								{/* <Row>key: {option.key}</Row> */}
								{/* <Row>value: {option.value}</Row> */}
								{/* <Row>label: {option.label}</Row> */}

								<Button.Button
									text="Button"
									onClick={() => console.log('button clicked')}
								/>
							</Row>
						</Row>
					)}
				/>
			</Flex>
		</LocalizationProvider>
	)
}