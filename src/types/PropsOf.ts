import { FC } from "react";

type PropsOf<Component extends FC<any>> = Component extends FC<infer K>
	? K
	: never;

export default PropsOf;
