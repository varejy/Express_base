import React, { useCallback, useEffect, useMemo, useRef } from "react";
import _, { clamp } from "lodash"
import styled from "styled-components"
import theme from "../../styles/theme"
import useInternal from "../../hooks/useInternal"
import ArrowUp from "../../icons/stepper-arrow-up"
import ArrowDown from "../../icons/stepper-arrow-down"
import { inputify } from "../../utils/react";

interface StyledProps {
	width: string

	disabled: boolean
}

const StyledStepper = styled.div<StyledProps>`
	box-sizing: border-box;
	width: ${props => props.width};
	height: 32px;
	display: grid;
	grid-template-columns: 1fr 18px;
	overflow: hidden;

	background-color: white;
	border: 1px solid ${theme.colors.color_border_basic};
	border-radius: 5px;

	.input {
		font-family: ${theme.font.l};
		font-style: normal;
		font-weight: 400;
		font-size: 14px;
		line-height: 18px;

		width: 100%;
    	border: none;
		outline: none;
		padding: 0;
		text-align: center;

		&:hover {
			border-color: ${theme.colors.primary};
		}

		&::-webkit-inner-spin-button {
			display: none;
		}
	}

	.step-buttons {
		display: grid;
		grid-template-columns: 1fr;
		grid-template-rows: 1fr 1fr;
		justify-content: center;
		align-items: center;

		border-left: 1px solid;
		border-color: ${theme.colors.color_border_basic};

		.step-button {
			width: 100%;
			height: 100%;
			display: flex;
			justify-content: center;
			align-items: center;
			padding: 0;
			background-color: transparent;
			border: none;
			cursor: ${({disabled}) => disabled ? "not-allowed" : "pointer"};

			& svg {
				fill: ${theme.colors.text_placeholder};
			}

			&:hover svg {
				fill: ${theme.colors.primary};
			}
		}
	}

	&[data-disabled=true] {
		background: ${theme.colors.disabled_filled};
		border-color: ${theme.colors.color_border_basic};

		.input {
			color: ${theme.colors.disabled_text};
		}

		.step-buttons {
			border-color: ${theme.colors.color_border_basic};

			.step-button svg {
				fill: ${theme.colors.disabled_text};
			}
		}
	}
`

const Stepper = inputify<Stepper.Props, Stepper.Value>(({
	id,

	value,

	min = -Infinity,
	max = Infinity,
	step = 1,

	disabled,

	width = '59px',
	autoFocus = false,

	getRef,

	onChange,

	onSubmit,
}) => {
	const ref = useRef<HTMLInputElement | null>(null)

	const internalValue = useMemo(
		() => clamp(value ?? 0, min, max),
		[value, min, max]
	)

	const setValue = useCallback(
		(value: Stepper.Value) => onChange(clamp(value, min, max)),
		[onChange, min, max]
	)

	const focus = useCallback(() => {
		if (ref.current) {
			ref.current.focus()
			ref.current.select()
		}
	}, [])

	const blur = useCallback(() => {
		if (ref.current)
			ref.current.blur()
	}, [])

	const increase = useCallback(() => {
		setValue(internalValue + step)
	}, [onChange, internalValue, step])

	const decrease = useCallback(() => {
		setValue(internalValue - step)
	}, [onChange, internalValue, step])

	return (
		<StyledStepper
			width={width}
			data-disabled={disabled}
			disabled={disabled}
		>
			<input
				autoFocus={autoFocus}
				ref={input => {
					ref.current = input

					if (getRef && input)
						getRef(input)
				}}
				id={id}
				className="input"
				type='tel'
				value={internalValue.toString()}
				disabled={disabled}
				onChange={e => {
					let value = e.target.value
					const minuses = value.match(/-/g)?.length || 0
					value = value.replace(/\D/g, '')

					setValue(value ? parseFloat(value) * (1 - minuses % 2 * 2) : 0)
				}}
				onFocus={focus}
				onKeyDown={e => {
					if (e.key === 'Enter') {
						onSubmit?.()
					} else if (e.key === 'Escape') {
						e.preventDefault()
						blur()
					}
				}}
			/>
			<div className="step-buttons">
				<button
					className="step-button"
					disabled={disabled}
					onClick={() => {
						increase()
						focus()
					}}
				>
					{ArrowUp}
				</button>

				<button
					className="step-button"
					disabled={disabled}
					onClick={() => {
						decrease()
						focus()
					}}
				>
					{ArrowDown}
				</button>
			</div>
		</StyledStepper>
	)
})

declare namespace Stepper {
	type Value = number

	interface Props {
		id?: string

		min?: number
		max?: number
		step?: number

		width?: string

		autoFocus?: boolean
		
		getRef?: (ref: HTMLInputElement | null) => void

		onSubmit?: () => void
	}
}

export default Stepper
