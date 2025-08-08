import React, { FC, useCallback, useContext, useEffect, useRef } from "react"
import TextSelect from "../.."
import useInternal from "../../../../hooks/useInternal"
import Select from "../../../Select"
import TextBox from "./components/TextBox"

const Selected: FC<Selected.Props> = ({ disabled, selected }) => {
    const context = useContext(TextSelect.Context)

    const [internalValue, setInternalValue] = useInternal(context?.value ?? "")

    const setValue = useCallback(
      (value: string) => {
        context?.onChange(value)
        setInternalValue(value)
      },
      [context?.onChange, setInternalValue],
    )

    const rootRef = useRef<HTMLInputElement | null>(null)

    useEffect(() => {
        if (!rootRef.current)
            return

        if (context?.focused)
            rootRef.current.focus()
        else
            rootRef.current.blur()
    }, [context?.focused])

    return context && (
        <TextBox
            ref={rootRef}

            placeholder={context.placeholder}
            disabled={disabled}
            selected={selected}

            value={internalValue}

            onChange={(event) => setValue(event.target.value)}
            onKeyDown={(event) => {
                if (event.key !== "ArrowUp" && event.key !== "ArrowDown" && (event.key !== "Enter" || !context.options)) {
                    return
                }

                event.preventDefault()
                event.stopPropagation()

                if (event.key === "Enter")
                    context.onSelect(context.options![context.hoveredOptionIndex])
                else if (event.key === "ArrowUp")
                    context.onPrevOption()
                else if (event.key === "ArrowDown")
                    context.onNextOption()
            }}
        />
    )
}

declare namespace Selected {
    type Props = Select.SelectedComponentBase.Props
}

export default Selected
