import { extend } from "lodash"
import React, { createContext, Dispatch, ReactElement, useCallback, useEffect, useMemo, useState } from "react"
import { InputifiedComponentProps, inputify, InputifyComponentProps } from "../../utils/react"
import Select from "../Select"
import Option from "./components/Option"
import Selected from "./components/Selected"
import OptionType from "../../types/Option";

const Context = createContext<TextSelect.Context.Value | null>(null)

const TextSelect = extend(
    inputify(
        (<OptionValue extends unknown>({ value = "", placeholder, options, open, focused, onSelect, onChange, onBlur, ...props }: TextSelect.InternalProps<OptionValue>) => {
            const [hoveredOptionIndex, setHoveredOptionIndex] = useState(-1)

            const internalOnSelect = useCallback(
                (option: OptionType<OptionValue>) => {
                    onChange(option.label)
                    onSelect?.(option)
                    onBlur()
                },
                [onSelect, onChange],
            )

            const internalOpen = useMemo(() => open || (!!options?.length && focused), [open, !!options?.length, focused])

            const onNextOption = useCallback(() => {
                setHoveredOptionIndex((value) => Math.min(value + 1, ((options?.length ?? 0) - 1)))
            }, [setHoveredOptionIndex, options?.length])

            const onPrevOption = useCallback(() => {
                setHoveredOptionIndex((value) => Math.max(value - 1, -1))
            }, [setHoveredOptionIndex])

            useEffect(() => {
                setHoveredOptionIndex(-1)
            }, [options])
            
            return (
                <Context.Provider value={{
                    value,

                    hoveredOptionIndex,

                    placeholder,
                    options: options as OptionType<unknown>[],

                    focused,
                    open: internalOpen,

                    onChange,
                    onChangeHoveredOptionIndex: setHoveredOptionIndex,

                    onSelect: internalOnSelect as Dispatch<OptionType<unknown>>,
                    onNextOption,
                    onPrevOption,
                }}>
                    <Select
                        {...props}

                        focused={focused}
                        open={internalOpen}

                        options={options}
                        arrow={false}
        
                        Selected={Selected}
                        Option={Option}

                        onSelect={internalOnSelect}

                        onBlur={onBlur}
                    />
                </Context.Provider>
            )
        })
    ) as <OptionValue>(props: TextSelect.Props<OptionValue>) => ReactElement | null,
    {
        Context,
    }
)

declare namespace TextSelect {
    type Value = string

    interface PropsBase<OptionValue> extends Omit<Select.PropsBase<OptionValue>, "Option" | "Selected"> {
    }

    type InternalProps<OptionValue> = PropsBase<OptionValue> & InputifyComponentProps<Value>

	type Props<OptionValue> = PropsBase<OptionValue> & InputifiedComponentProps<Value>
}

declare namespace TextSelect.Context {
    interface Value extends Required<Pick<TextSelect.InternalProps<unknown>, "options" | "focused" | "open" | "onChange" | "onSelect">>, Pick<TextSelect.InternalProps<unknown>, "placeholder"> {
        value: TextSelect.Value

        hoveredOptionIndex: number

        onChangeHoveredOptionIndex: Dispatch<number>

        onNextOption: () => void
        onPrevOption: () => void
    }
}

export default TextSelect
