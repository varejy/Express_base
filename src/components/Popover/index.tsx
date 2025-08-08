import React, { FC, useMemo } from "react"
import useInternal from "../../hooks/useInternal"
import { ClickAwayListener } from "../ClickAwayListener"
import Float from "../Float"
import Root from "./components/Root"

const Popover: FC<Popover.Props> = ({
    children,
    
    open,
    onClose,

    ...props
}) => {
    const [internalOpen, setInternalOpen] = useInternal(open ?? false, { when: () => typeof open === "undefined" })

    const content = useMemo(() => (
        <ClickAwayListener onClickAway={() => {
            if (!internalOpen)
                return
            
                setInternalOpen(false)
                onClose?.()
            }}>
            {children}
        </ClickAwayListener>
    ), [internalOpen, onClose, children])

    return (
        <Float {...props}>
            {open && content}
        </Float>
    )
}

declare namespace Popover {
    export interface Props extends Float.Props {
        open?: boolean

        onClose?: () => void
    }
}

export default Popover
