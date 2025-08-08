import { Dispatch, FC, ReactComponentElement, ReactElement } from "react"
import { GroupableCoreGridContextState } from "./components/GroupableCore"
import { GroupAreaHoverCoreGridContextState } from "./components/GroupAreaHoverCore"
import { MoveableCoreGridContextState } from "./components/MoveableCore"
import { ResizeType } from "./components/ResizableCore/components/ResizeItemLayout"

export type Modify<T, R> = Omit<T, keyof R> & R

export type GridContextState = GroupableCoreGridContextState & MoveableCoreGridContextState & GroupAreaHoverCoreGridContextState

export interface GridContextOptions extends GridOptions {
  width: number
  height: number
  
  layout: PrivateLayout
  layoutItems: Record<string, PrivateLayoutItemConfig>

  state: GridContextState

  setLayout: Dispatch<PrivateLayout>
}

export type Extendable<T> = Pick<T, keyof T>

export type LayoutItemContextOptions = PrivateLayoutItem & {
  index: number
  
  Layout: ItemLayout
}

export interface DragAreaContextOptions {
  onDragStart?: DragStartEvent | DragStartEvent[]
  onDrag?: DragEvent | DragEvent[]
  onDragStop?: DragEvent | DragEvent[]
}

export interface GroupAreaContextOptions {
  onGroupAreaEnter?: GroupAreaEvent | GroupAreaEvent[]
  onGroupAreaLeave?: GroupAreaEvent | GroupAreaEvent[]
}

export interface GridOptions {
  columnSize: number
  rowSize: number

  columns: number
  rows: number

  gap: number
}

export interface LayoutItemDrag {
  cursorOffsetX: number
  cursorOffsetY: number

  from: string
}

export interface LayoutItemResize {
  cursorOffsetX: number
  cursorOffsetY: number

  type: ResizeType
}

export type LayoutItemSizeLimits = GridLayoutItemSizeLimits & FlowLayoutItemSizeLimits

export interface LayoutItemFeatures {
  moveable?: boolean
  resizable?: boolean
  groupable?: boolean
}

export interface LayoutItemConfig extends LayoutItemSizeLimits, LayoutItemFeatures {
}

export interface LayoutItemBase<Type extends string = string> extends LayoutItemConfig {
  type: Type

  indexes: string[]

  drag?: LayoutItemDrag
  resize?: LayoutItemResize

  visible?: boolean
}

//#region GridLayoutItem
export interface GridLayoutItemSizeLimits {
  minColumns?: number
  minRows?: number

  maxColumns?: number
  maxRows?: number
}

export interface GridLayoutItemRect1 {
  columnStart: number
  rowStart: number

  columnEnd: number
  rowEnd: number
}

export interface GridLayoutItemRect2 {
  column: number
  row: number

  columns: number
  rows: number
}

export type GridLayoutItemRect = GridLayoutItemRect1 | GridLayoutItemRect2

export type GridLayoutItemWithRect1 = LayoutItemBase<"grid"> & GridLayoutItemRect1
export type GridLayoutItemWithRect2 = LayoutItemBase<"grid"> & GridLayoutItemRect2
export type GridLayoutItem = LayoutItemBase<"grid"> & GridLayoutItemRect
//#endregion

//#region FlowLayoutItem
export interface FlowLayoutItemSizeLimits {
  minWidth?: number
  minHeight?: number

  maxWidth?: number
  maxHeight?: number
}

export interface FlowLayoutItemRect {
  x: number
  y: number

  width: number
  height: number
}

export type FlowLayoutItem = LayoutItemBase<"flow"> & FlowLayoutItemRect
//#endregion

//#region LayoutItem
export interface LayoutItemRect extends FlowLayoutItemRect { }

export type LayoutItem = GridLayoutItem | FlowLayoutItem
//#endregion

export type Layout = LayoutItem[]

export type PrivateLayoutItemConfig = LayoutItemSizeLimits & Required<LayoutItemFeatures>

export interface PrivateLayoutItemBase<Type extends string = string> extends Modify<LayoutItemBase<Type>, PrivateLayoutItemConfig> {
  id: string
}

export type PrivateGridLayoutItemWithRect1 = PrivateLayoutItemBase<"grid"> & GridLayoutItemRect1
export type PrivateGridLayoutItemWithRect2 = PrivateLayoutItemBase<"grid"> & GridLayoutItemRect2
export type PrivateGridLayoutItem = PrivateLayoutItemBase<"grid"> & GridLayoutItemRect

export type PrivateFlowLayoutItem = PrivateLayoutItemBase<"flow"> & FlowLayoutItemRect

export type PrivateLayoutItem = PrivateGridLayoutItem | PrivateFlowLayoutItem

export type PrivateLayout = PrivateLayoutItem[]

export interface CursorPosition {
  cursorX: number,
  cursorY: number
}

export type CalculateLayoutItemRectGridOptions = Pick<GridOptions, "columnSize" | "rowSize" | "gap">
export type CalculatedGridOptions = CalculateLayoutItemRectGridOptions & Partial<Pick<GridOptions, "columns" | "rows">>

export type DragStartEvent = (cursorX: number, cursorY: number, indexes: string[]) => void
export type DragEvent = (x: number, y: number) => void
export type GroupAreaEvent = () => void

export interface ItemLayoutProps {
  children: Record<string, ReactElement> | ReactComponentElement<ItemLayout>
}

export type ItemLayout = FC<ItemLayoutProps>

export interface StartDraggingOptions {
  grid: GridContextOptions

  itemId: string,

  indexes: string[]

  cursorX: number
  cursorY: number
}

export interface StopDraggingOptions {
  grid: GridContextOptions,

  itemId: string,

  itemPosition: Position,
  hoveredItemId?: string,
}

export interface StartResizingOptions {
  grid: GridContextOptions
  item: PrivateLayoutItem

  type: ResizeType

  cursorX: number
  cursorY: number
}

export interface StopResizingOptions {
  grid: GridContextOptions
  item: PrivateLayoutItem

  cursorX: number
  cursorY: number
}

export interface CalculateItemResizeOptions {
  cursorPosition: Position
  cursorOffset: Position

  grid: GridContextOptions
  item: PrivateLayoutItem

  type: ResizeType
}

export interface Position {
  x: number
  y: number
}
