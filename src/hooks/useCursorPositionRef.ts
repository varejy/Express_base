import { clone } from "lodash";
import { MutableRefObject, useEffect, useRef } from "react";

export interface Position {
  x: number
  y: number
}

interface CursorPositionHandlerOptions {
  offset?: Position

  ref: MutableRefObject<Position>
}

const cursorPosition: Position = {
  x: 0,
  y: 0,
}

const setCursorPositionHandlers: CursorPositionHandlerOptions[] = [ ]

function handler(event: MouseEvent) {
  if (cursorPosition.x === event.clientX && cursorPosition.y === event.clientY) {
    return
  }

  cursorPosition.x = event.clientX
  cursorPosition.y = event.clientY

  setCursorPositionHandlers.forEach(setCursorPositionHandler => {
    const localCursorPosition = clone(cursorPosition)

    if (setCursorPositionHandler.offset) {
      localCursorPosition.x -= setCursorPositionHandler.offset.x
      localCursorPosition.y -= setCursorPositionHandler.offset.y
    }
    
    Object.assign(setCursorPositionHandler.ref.current, localCursorPosition)
  })
}

document.addEventListener('mousedown', handler)
document.addEventListener('mousemove', handler)
document.addEventListener('mouseup', handler)

export default function useCursorPositionRef(offset?: Position) {
  const cursorPositionRef = useRef<Position>(clone(cursorPosition))
  
  useEffect(() => {
    const setCursorPositionHandler: CursorPositionHandlerOptions = {
      offset,
      
      ref: cursorPositionRef,
    }

    if (!setCursorPositionHandlers.includes(setCursorPositionHandler))
      setCursorPositionHandlers.push(setCursorPositionHandler)

    return () => {
      const index = setCursorPositionHandlers.indexOf(setCursorPositionHandler)

      if (index !== -1)
        setCursorPositionHandlers.splice(index, 1)
    }
  }, [])

  return cursorPositionRef.current;
}
