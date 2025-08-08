import React, { useEffect, useRef, useState } from "react"
import styled from "styled-components"
import { inputify } from "../../utils/react"
import { InputBorders } from "../InputBorders"
import _ from "lodash"

function pad(n: number | string) {
	return String(n).padStart(2, "0");
}

function dateToString(date: Date) {
	const h = date.getHours();
	const m = date.getMinutes();
	const s = date.getSeconds();

	return [h, m, s]
		.map((n) => (typeof n === "number" ? pad(n) : "00"))
		.join(":")
}

const StyledInput = styled.input`
	height: 17px;
	border: none;
	outline: none;

	&[type="time"]::-webkit-calendar-picker-indicator {
		display: none;
	}
`

const TimeInput = inputify<TimeInput.Props, TimeInput.Value>(({
	value,
	onChange,
	autoFocus,
	...props
}) => {
	const [text, setText] = useState("");
	const ref = useRef<HTMLInputElement>(null);

	useEffect(() => {
		if (value)
			setText(dateToString(value));
	}, [value, focus]);

	useEffect(() => {
		if (autoFocus)
			ref.current?.focus();
	}, [autoFocus]);

	return (
		<InputBorders  {...props}>
			<StyledInput
				ref={ref}
				value={text}
				type="time"
				step="1"
				onChange={e => {
					setText(e.target.value)

					const match = e.target.value.match(/(\d\d?)\D+(\d\d?)\D+(\d\d?)/)
					if (!match)
						return

					const newDate = value ? new Date(value) : new Date(0)
					const [, h, m, s] = match

					newDate.setHours(parseInt(h, 10))
					newDate.setMinutes(parseInt(m, 10))
					newDate.setSeconds(parseInt(s, 10))

					onChange(newDate)
				}}
			/>
		</InputBorders>
	)
})

namespace TimeInput {
	export type Value = Date | null;

	export interface Props {
		autoFocus?: boolean;
	}
}

export default TimeInput;
