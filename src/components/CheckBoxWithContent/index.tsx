import React, { MouseEvent, PropsWithChildren, useCallback } from 'react';
import { inputify } from '../../utils/react';
import Row from '../Row';
import CheckBox from '../CheckBox';
import StyleProps from '../../types/StyleProps';
import { extend } from 'lodash';
import Content from './components/Content';
import Root from './components/Root';

const CheckBoxWithContent = extend(
	inputify<CheckBoxWithContent.Props, boolean>(({
		children,

		value = false,
		hovered,
		focused,
		error,
		disabled,

		gap = "14px",

		style,
		className,

		onChange,
		onEnter,
		onLeave,
		onFocus,
		onBlur,
	}) => {
		const onClick = useCallback((event: MouseEvent<HTMLDivElement>) => {
			event.preventDefault()
			event.stopPropagation()

			disabled ? undefined : onChange(!value)
		}, [onChange, value, disabled]);

		return (
			<Root
				style={style}
				className={className}

				onMouseEnter={onEnter}
				onMouseLeave={onLeave}
				onFocus={onFocus}
				onBlur={onBlur}
				onClick={onClick}
			>
				<Row
					align="center"
					gaps={gap}
				>
					<CheckBox
						value={value}
						hovered={hovered}
						focused={focused}
						error={error}
						disabled={disabled}

						onChange={onChange}

						onEnter={onEnter}
						onLeave={onLeave}
						onFocus={onFocus}
						onBlur={onBlur}
					/>
					<Content
						active={value}
						disabled={disabled}
					>
						{children}
					</Content>
				</Row>
			</Root>
		)
	}),
	{
		classes: {
			root: Root.styledComponentId,
			content: Content.styledComponentId,
		}
	}
)

declare namespace CheckBoxWithContent {
	export interface Props extends PropsWithChildren, StyleProps<typeof Root> {
		gap: string
	}
}

export default CheckBoxWithContent
