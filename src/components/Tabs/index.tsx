import React, { Dispatch, Key } from "react"
import Option from "../../types/Option"
import StyleProps from "../../types/StyleProps"
import { inputify } from "../../utils/react"
import MonoBlock from "./components/Monoblock"
import Vertical from "./components/Vertical"
import Panels from "./components/Panels"
import Transparent from "./components/Transparent"

const variants = {
	panels: Panels,
	monoblock: MonoBlock,
	transparent: Transparent,
	vertical: Vertical,
}

type Variant = keyof typeof variants

const Tabs = inputify<Tabs.Props, Key>(
	({
		variant,
		...props
	}) => {
		const Tabs = variants[variant]
		return Tabs && <Tabs {...props} />
	}
)

declare namespace Tabs {
	export interface Props extends StyleProps {
		options: Option<any>[]
		variant: Variant

		onChangeSelectedOption?: Dispatch<Option<any>>
	}
}

export default Tabs
