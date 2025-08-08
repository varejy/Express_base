import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { inputify, setRefValue } from "../../utils/react";
import Flex from "../Flex";
import { ControlProps, InputBorders } from '../InputBorders';
import Overlayer from "../Overlayer";
import { ClickAwayListener } from "../ClickAwayListener";
import Calendar from "../Calendar";
import Row from "../Row";
import Icon from "../Icon";
import theme from "../../styles/theme";
import styled from "styled-components";

function pad(number: number | string) {
	return String(number).padStart(2, "0");
}

function dateToString(date: Date) {
	return `${pad(date.getDate())}.${pad(
		date.getMonth() + 1,
	)}.${date.getFullYear()}`;
}

// function formatText(text: string) {
// 	return text
// 		.trim()
// 		.replace(/^(\d[\.,])/, '0$1')
// 		.replace(/(^\d\d[\.,])(\d[\.,])/, '$10$2')
// 		.replace(/^((?:\d\d[\.,])?\d\d)(\d+)$/, `$1.$2`)
// 		.replace(/.*?(\d\d[\.,]\d\d[\.,]\d{1,4}).*/, '$1')
// 		.replace(/,/g, '.')
// }

function parseDate(text: string) {
	const dateMatch = text.match(/(\d\d?)\.(\d\d?)\.(\d{1,4})?/);

	if (!dateMatch) return null;

	const [, stringDate, stringMonth, stringYear] = dateMatch;

	const date = parseInt(stringDate, 10);
	const month = parseInt(stringMonth, 10) - 1;
	const year =
		// eslint-disable-next-line no-nested-ternary
		typeof stringYear === "string"
			? stringYear.length < 4
				? parseInt(stringYear, 10) + 2000
				: parseInt(stringYear, 10)
			: new Date().getFullYear();

	return new Date(year, month, date);
}

const StyledInput = styled.input`
	width: 72px;
	min-width: 72px;
	height: 18px;
	border: none;
	outline: none;
`

const DatePicker = inputify<DatePicker.Props, DatePicker.Value>(
	({
		value,
		onChange,
		minDate,
		maxDate,
		locale,
		autoFocus,
		ref,
		...props
	}) => {
		const date = useMemo(() => value ? new Date(value) : new Date(), [value])

		const innerRef = useRef<HTMLInputElement>()
		const [focus, setFocus] = useState(false);
		const [text, setText] = useState(dateToString(date));
		const [showPicker, setShowPicker] = useState(false);

		const clampAndChange = useCallback((value: Date) => {
			let newDate = new Date(value);

			if (minDate && newDate.valueOf() < minDate.valueOf())
				newDate = new Date(minDate);

			if (maxDate && newDate.valueOf() > maxDate.valueOf())
				newDate = new Date(maxDate);

			onChange(newDate);
		}, [minDate, maxDate, onChange]);

		useEffect(() => {
			if (!focus) setText(dateToString(date));
		}, [date, focus]);

		useEffect(() => {
			if (autoFocus)
				innerRef.current?.focus();
		}, [autoFocus]);

		return (
			<Overlayer
				overlay={
					showPicker && (
						<ClickAwayListener
							onClickAway={() => setShowPicker(false)}
						>
							<Calendar
								value={value}
								onSubmit={(date) => {
									clampAndChange(date);
									setText(dateToString(date));
									setShowPicker(false)
								}}
								onCancel={() => {
									setShowPicker(false)
								}}
								minDate={minDate}
								maxDate={maxDate}
								locale={locale}
							/>
						</ClickAwayListener>
					)
				}
			>
				<InputBorders {...props}>
					<Row gaps="10px*">
						<StyledInput
							value={text}
							onChange={e => {
								setText(e.target.value);

								const date = parseDate(e.target.value);

								if (date)
									clampAndChange(date);
							}}
							ref={input => {
								if (!input) return;

								if (ref) setRefValue(ref, input);
								innerRef.current = input

								input.onkeydown = (e) => {
									e.stopPropagation();

									if (e.key === "Enter" || e.key === "Escape") {
										setFocus(false);
										input.blur();
										setText(dateToString(date));
									}
								};
								input.onfocus = () => setFocus(true);
								input.onblur = () => setFocus(false);
							}}
						/>

						<Flex
							justify="center"
							align="center"
							style={{ cursor: "pointer" }}
							onClick={() => setShowPicker(true)}
						>
							<Icon id='calendar' size={16} colors={[theme.colors.primary]} />
						</Flex>
					</Row>
				</InputBorders>
			</Overlayer>
		);
	},
);

namespace DatePicker {
	export type Value = Date

	export interface Props
		extends React.RefAttributes<HTMLInputElement>,
		ControlProps {
		autoFocus?: boolean
		minDate?: Date;
		maxDate?: Date;

		locale?: Calendar.Props['locale']
	}
}

export default DatePicker
