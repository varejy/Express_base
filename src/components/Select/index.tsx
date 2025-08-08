import React, { ComponentType, Dispatch, HTMLAttributes, Key, PropsWithChildren, ReactElement, ReactNode, useEffect, useMemo } from "react"
import { inputify, InputifiedComponentProps, InputifyComponentProps } from "../../utils/react";
import OptionType from "../../types/Option";
import { Props as InputBordersProps } from "../InputBorders";
import Overlayer from "../Overlayer";
import Row from "../Row";
import useInternal from "../../hooks/useInternal";
import { ClickAwayListener } from "@mui/material";
import Column from "../Column";

import Root from "./components/Root";
import OverlayBorders from "./components/OverlayBorders";
import InternalOptionList from "./components/OptionList";
import MainBorders from "./components/MainBorders";
import InternalText from "./components/Text";
import ArrowContainer from "./components/ArrowContainer";
import Icon from "../Icon";
import { extend, isUndefined } from "lodash";

const Select = extend(
	inputify(
		<OptionValue extends unknown>({
			style,
			className,

			value,

			hovered,
			focused,
			error,
			disabled,

			hasBorders,
			hasPaddings,
			nested,

			open,
			options,
			placeholder,
			direction = "down",
			arrow = true,
			closeOnSelect = true,

			Option = InternalOptionList.Item,
			Selected = InternalText,

			onChange,
			onSelect,

			onEnter,
			onLeave,
			onFocus,
			onBlur,
		}: Select.InternalProps<OptionValue>) => {
			const [internalOpen, setInternalOpen] = useInternal(open ?? false, { when: () => isUndefined(open) })

			function toggleOpen() {
				setInternalOpen((value) => {
					value = !value

					if (value)
						onFocus()
					else
						onBlur()

					return value
				})
			}

			function makeClose() {
				setInternalOpen(false)
				onLeave()
				onBlur()
			}

			const mainInputBordersControlProps = useMemo(() => ({
				hasBorders,
				hasPaddings,
				nested,

				direction,

				hovered,
				focused,
				error,
				disabled,
			}), [hasBorders, hasPaddings, nested, direction, hovered, focused, error, disabled])

			const overlayInputBordersControlProps = useMemo(() => ({
				...mainInputBordersControlProps,

				hasPaddings: false,

				nested: undefined,

				direction,
			}), [mainInputBordersControlProps, direction])

			const selectedOption = useMemo(() => options?.find((option) => option.key === value), [options, value])

			useEffect(() => {
				if (disabled)
					makeClose()
			}, [disabled])

			return (
				<ClickAwayListener
					onClickAway={makeClose}
				>
					<Root
						style={style}
						className={className}

						disabled={disabled}

						onClick={toggleOpen}

						onMouseEnter={onEnter}
						onMouseLeave={onLeave}
					>
						<Overlayer style={{ height: "100%" }} overlay={internalOpen && !disabled && (
							<OverlayBorders
								{...overlayInputBordersControlProps}

								onEnter={onEnter}
								onLeave={onLeave}
							>
								<InternalOptionList direction={direction}>
									<Column
										sizes="auto!*"
									>
										{
											options?.map((option) => (
												<Option
													key={option.key}

													selected={option.key === value}

													option={option}

													onClick={(event) => {
														event.stopPropagation()

														if (closeOnSelect)
															makeClose()

														onChange(option.key)
														onSelect?.(option)
													}}
												>
													{option.label}
												</Option>
											))
										}
									</Column>
								</InternalOptionList>
							</OverlayBorders>
						)}>
							<MainBorders
								{...mainInputBordersControlProps}
								open={!disabled && internalOpen}

								onEnter={onEnter}
								onLeave={onLeave}
							>
								<Row
									sizes="1fr auto!"
									gaps="10px*"

									align="center"
								>
									<Selected
										disabled={disabled}
										selected={!!selectedOption}
									>
										{selectedOption ? selectedOption.label ?? "" : placeholder ?? ""}
									</Selected>
									{arrow && (
										<ArrowContainer>
											<Icon id="down-arrow" size={[8, 5]}></Icon>
										</ArrowContainer>
									)}
								</Row>
							</MainBorders>
						</Overlayer>
					</Root>
				</ClickAwayListener>
			)
		}
	) as <OptionValue>(props: Select.Props<OptionValue>) => ReactElement | null,
	{
		OptionList: InternalOptionList,
		Text: InternalText,
	}
)

declare namespace Select {
	type Direction = "up" | "down"

	type Value = Key

	type OptionComponentBase = ComponentType<OptionComponentBase.Props>

	namespace OptionComponentBase {
		interface Props extends Pick<HTMLAttributes<HTMLElement>, "onClick"> {
			children?: ReactNode

			selected: boolean
			hovered?: boolean

			option: OptionType<unknown>
		}
	}

	type SelectedComponentBase = ComponentType<SelectedComponentBase.Props>

	namespace SelectedComponentBase {
		interface Props extends PropsWithChildren {
			disabled: boolean
			selected: boolean
		}
	}

	interface PropsBase<OptionValue> extends Omit<InputBordersProps, "children"> {
		open?: boolean
		options?: OptionType<OptionValue>[]
		placeholder?: string
		direction?: Direction
		arrow?: boolean
		closeOnSelect?: boolean

		Option?: OptionComponentBase
		Selected?: SelectedComponentBase

		onSelect?: Dispatch<OptionType<OptionValue>>
	}

	type InternalProps<OptionValue> = PropsBase<OptionValue> & InputifyComponentProps<Value>

	type Props<OptionValue> = PropsBase<OptionValue> & InputifiedComponentProps<Value>

	namespace OptionList {
		type Props = InternalOptionList.Props

		namespace Item {
			type Props = InternalOptionList.Item.Props

			namespace Root {
				type props = InternalOptionList.Item.Root.Props
			}
		}
	}

	namespace Text {
		type Props = InternalText.Props
	}
}

export default Select
