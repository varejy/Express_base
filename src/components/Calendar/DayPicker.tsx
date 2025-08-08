import React, { FC, useCallback, useMemo } from "react";
import styled from "styled-components";
import theme from "../../styles/theme";

function daysInMonth(month, year) {
	return new Date(year, month + 1, 0).getDate()
}

interface GridProps {
	rows: number
}
const StyledGrid = styled.div<GridProps>`
	display: grid;
	grid-template-columns: repeat(7, 30px);
	grid-template-rows: repeat(${props => props.rows}, 30px);
	gap: 3px;
`

interface GridItemProps {
	active: boolean
	selected: boolean
	disabled: boolean
}
const StyledGridItem = styled.div<GridItemProps>`
	display: flex;
	justify-content: center;
	align-items: center;
	border-radius: 50%;
	padding: 1px;
	cursor: ${props => props.disabled ? 'default' : 'pointer'};
	filter: ${props => props.disabled ? `blur(2px)` : `none`};

	color: ${props => props.selected
		? 'white'
		: (props.active
			? theme.colors.primary
			: theme.colors.disabled_text
		)
	};
	background-color: ${props => props.selected
		? theme.colors.accent
		: 'white'
	};

	&:hover {
		filter: brightness(.9)
	}
`

interface Props {
	value: Date
	onChange: (value: Date) => void
	view: Date
	setView: (value: Date) => void
	onClose?: () => void
	minDate?: Date
	maxDate?: Date
}

export const DayPicker: FC<Props> = ({
	value,
	onChange,
	view,
	onClose,
	minDate,
	maxDate,
}) => {
	const {
		//date,
		month,
		year,
		daysInPrevMonth,
		daysInThisMonth,
		dayOfWeek,
		rows,
	} = useMemo(() => {
		const date = view.getDate()
		const month = view.getMonth()
		const year = view.getFullYear()

		const daysInPrevMonth = daysInMonth(month - 1, year)
		const daysInThisMonth = daysInMonth(month, year)

		const dayOfWeek = new Date(year, month, 1).getDay()
		const rows = 6 // Math.ceil((daysInThisMonth + dayOfWeek - 1) / 7)

		return {
			date,
			month,
			year,
			daysInPrevMonth,
			daysInThisMonth,
			dayOfWeek,
			rows,
		}
	}, [view.getFullYear(), view.getMonth(), view.getDay()])

	const isOutOfRange = useCallback((day: number) => {
		if (minDate) {
			const startOfMinDate = new Date(minDate)
			startOfMinDate.setHours(0, 0, 0, 0)

			const date = new Date(view)
			date.setDate(day)

			if (date.valueOf() < startOfMinDate.valueOf())
				return true
		}

		if (maxDate) {
			const startOfView = new Date(view)
			startOfView.setDate(day)
			startOfView.setHours(0, 0, 0, 0)

			if (startOfView.valueOf() > maxDate.valueOf())
				return true
		}

		return false
	}, [view, minDate, maxDate])

	return (
		<StyledGrid
			rows={rows}
		>
			{Array(rows * 7).fill(null).map((_, i) => {
				i = i - dayOfWeek + 1
				const outOfRange = isOutOfRange(i + 1)

				return (
					<StyledGridItem
						key={i}
						disabled={outOfRange}
						active={0 <= i && i < daysInThisMonth}
						selected={new Date(
							year,
							month,
							i + 1,
							value.getHours(),
							value.getMinutes(),
							value.getSeconds(),
							value.getMilliseconds(),
						).valueOf() === value.valueOf()}
						onClick={outOfRange
							? undefined
							: () => {
								const newDate = new Date(year, month, i + 1)
								onChange(newDate)
							}
						}
						onDoubleClick={onClose}
					>
						{i < 0
							? daysInPrevMonth + 1 + i
							: i % daysInThisMonth + 1
						}
					</StyledGridItem>
				)
			})}
		</StyledGrid>
	)
}