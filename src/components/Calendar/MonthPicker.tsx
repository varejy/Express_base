import React, { FC, useCallback, useMemo } from "react"
import styled from "styled-components"
import theme from "../../styles/theme"
import Row from "../Row"
import ArrowIcon from "./../../icons/circle-chevron-down"

function capitalize(text: string) {
	return text[0].toUpperCase() + text.substring(1)
}

interface SBP {
	direction: 'left' | 'right'
}
const StyledButton = styled.div<SBP>`
	width: 30px;
	display: flex;
	justify-content: center;
	cursor: pointer;
	color: ${theme.colors.secondary};

	& > * {
		rotate: ${props => props.direction === 'left' ? '90deg' : '-90deg'};
	}

	&:hover {
		color: ${theme.colors.primary};
	}
`

interface Props {
	locale: string
	minDate?: Date
	maxDate?: Date
	view: Date
	setView: (value: Date) => void
}

export const MonthPicker: FC<Props> = ({
	locale,
	minDate,
	maxDate,
	view,
	setView,
}) => {
	const formatter = useMemo(() => new Intl.DateTimeFormat(locale, {
		month: "short",
		year: "numeric",
	}), [locale])

	const setAndClampView = useCallback((year: number, month: number) => {
		let newView = new Date(year, month, view.getDate())

		if (minDate && newView.valueOf() < minDate.valueOf())
			newView = new Date(minDate)

		if (maxDate && newView.valueOf() > maxDate.valueOf())
			newView = new Date(maxDate)

		newView.setDate(view.getDate())
		newView.setHours(0, 0, 0, 0)
		setView(newView)
	}, [minDate, maxDate, setView])

	return (
		<Row
			justify="space-between"
			align="center"
			style={{
				height: '30px',
			}}
		>
			<StyledButton
				direction="left"
				onClick={() => {
					let month = view.getMonth()
					let year = view.getFullYear()

					if (--month < 0) {
						month += 12
						--year
					}

					setAndClampView(year, month)
				}}
			>
				<ArrowIcon color='currentColor' />
			</StyledButton>

			{capitalize(formatter.format(view))}

			<StyledButton
				direction="right"
				onClick={() => {
					let month = view.getMonth()
					let year = view.getFullYear()

					if (++month >= 12) {
						month -= 12
						++year
					}

					setAndClampView(year, month)
				}}
			>
				<ArrowIcon color='currentColor' />
			</StyledButton>
		</Row>
	)
}