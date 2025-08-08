import { extend } from "lodash"
import React, { PropsWithChildren, useLayoutEffect, useMemo, useRef } from "react"
import useChanged from "../../../../hooks/useChanged"
import useContextedFunction from "../../../../hooks/useContextedFunction"
import usePosition from "../../../../hooks/usePosition"
import useRender from "../../../../hooks/useRender"
import useSize from "../../../../hooks/useSize"
import { refUpdater } from "../../../../utils/functions"
import { withController } from "../../../../utils/react"
import InternalController from "./Controller"
import useRefWithSetter from "../../../../hooks/useRefWithSetter"

const trackers: Record<string, InternalController> = {}

const Tracker = extend(
    withController<Tracker.Props, InternalController>(
        ({
            children,
            
            id,
            
            controller,
        }) => {
            const render = useRender()
            
            const [rootRef, rootRefSetter] = useRefWithSetter<HTMLDivElement | null>(null)
            const root = rootRef.current

            const size = useSize(root)
            const position = usePosition(root)

            useChanged(() => {
                controller.emit("size", size)
            }, size, true)

            useChanged(() => {
                controller.emit("move", position)
            }, position, true)

            controller.setContext({
                rootRef,
            })

            Tracker.set(id, controller)

            useLayoutEffect(() => {
                render(true)
            }, [])

            return (
                <div
                    ref={rootRefSetter}
                >
                    {children}
                </div>
            )
        },
        InternalController
    ),
    {
        Controller: InternalController,

        set(id: string, container: InternalController) {
            trackers[id] = container
        },

        get(id: string): InternalController | undefined {
            return trackers[id]
        },
    }
)

declare namespace Tracker {
    type Controller = InternalController

    interface Props extends PropsWithChildren {
        id: string
    }
}

export default Tracker
