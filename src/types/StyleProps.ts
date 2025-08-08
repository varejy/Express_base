import { CSSProperties, FC } from "react";

type Props<Component extends FC> = Parameters<Component>["0"]
type Prop<
  Component extends FC,
  Name extends string | number | symbol,
  Fallback
> = Name extends keyof Props<Component>
    ? Props<Component>[Name]
    : Fallback

export default interface StyleProps<Component extends FC = FC> {
  style?: Prop<Component, "style", CSSProperties>
  className?: Prop<Component, "className", string>
}
