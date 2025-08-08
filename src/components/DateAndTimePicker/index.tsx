import React, { useCallback, useMemo } from "react"
import { inputify } from "../../utils/react"
import { InputBorder } from "../InputBorder"
import TimeInput from "../TimeInput"
import DatePicker from "../DatePicker"
import { InputGroup } from "../InputGroup"

const DateAndTimePicker = inputify<DateAndTimePicker.Props, DateAndTimePicker.Value>(
	({
		value,
		onChange,

		autoFocus,

		minDate,
		maxDate,

		locale,
	}) => {
		const onValidChange = useCallback((date: Date | null) => {
			if (date) onChange(date)
		}, [onChange])

		const autoDateFocus = useMemo(() => autoFocus === 'date' || autoFocus === true, [autoFocus])
		const autoTimeFocus = useMemo(() => autoFocus === 'time', [autoFocus])

		return (
			<InputGroup>
				<DatePicker
					autoFocus={autoDateFocus}

					value={value}
					onChange={onValidChange}

					minDate={minDate}
					maxDate={maxDate}

					locale={locale}
				/>
				<InputBorder />
				<TimeInput
					autoFocus={autoTimeFocus}

					value={value}
					onChange={onValidChange}
				/>
			</InputGroup>
		)
	}
)

namespace DateAndTimePicker {
	export type Value = Date

	export interface Props extends Omit<DatePicker.Props & TimeInput.Props, 'autoFocus'> {
		autoFocus?: boolean | 'date' | 'time'
	}
}

export default DateAndTimePicker