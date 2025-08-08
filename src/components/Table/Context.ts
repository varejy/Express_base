import { createContext, Dispatch } from "react";

const Context = createContext<Context.Value | null>(null);

declare namespace Context {
	interface Value {
		onRowClick?: Dispatch<any>;
		onRowDoubleClick?: Dispatch<any>;
	}
}

export default Context;
