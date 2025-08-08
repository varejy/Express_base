/* eslint-disable import/no-unresolved */
/* eslint-disable func-names */
import { noop } from "lodash";
import React, { MouseEventHandler, memo, useContext } from "react";
import { Cell as CellBase } from "rsuite-table";
import Table from "../..";
import useContextedFunction, { ContextedFunction } from "../../../../hooks/useContextedFunction";
import useDebounce from "../../../../hooks/useDebounce";
import { PropsOf } from "@emotion/react";

interface OnRowClickContext {
	original: Table.Props["onRowClick"];
}

const onRowClick: ContextedFunction<OnRowClickContext, [any], void> = function (
	data,
) {
	return this.original?.(data);
};

const Cell = memo((props: Cell.Props) => {
	const table = useContext(Table.Context);

	const onRowClickContext: OnRowClickContext = {
		original: table?.onRowClick,
	};

	const [contextedOnRowClick, setOnRowClickContext] = useContextedFunction(
		onRowClick,
		onRowClickContext,
	);

	setOnRowClickContext(onRowClickContext);

	const debouncedOnRowClick = useDebounce(contextedOnRowClick, 200);

	return (
		<CellBase
			{...props}
			onClick={(event) => {
				if (debouncedOnRowClick.pending()) {
					props.onDoubleClick?.(event);

					debouncedOnRowClick.cancel();

					table?.onRowDoubleClick?.(props.rowData);

					return;
				}

				props.onClick?.(event);

				if (table?.onRowDoubleClick)
					debouncedOnRowClick(props.rowData);
				else
					contextedOnRowClick(props.rowData)
			}}
			onDoubleClick={noop}
		/>
	);
});

declare namespace Cell {
	export interface PropsBase {
		onClick?: MouseEventHandler<HTMLElement>;
		onDoubleClick?: MouseEventHandler<HTMLElement>;
	}

	export type Props = PropsBase & PropsOf<typeof CellBase>;
}

export default Cell;
