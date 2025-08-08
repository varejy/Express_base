import { extend } from "lodash";
import React, { Dispatch, FC, forwardRef } from "react";
import { Table as TableBase, TableProps } from "rsuite";
import { Column, HeaderCell } from "rsuite-table";
import InternalContext from "./Context";
import InternalCell from "./components/Cell";
import { TableInstance } from "rsuite/esm/Table";

const Table = extend(
	forwardRef<Table.Ref, Table.Props>(
		({ onRowClick, onRowDoubleClick, ...props }, ref) => (
			<InternalContext.Provider value={{ onRowClick, onRowDoubleClick }}>
				<TableBase ref={ref} {...props} />
			</InternalContext.Provider>
		)
	),
	{
		Context: InternalContext,
		Column,
		HeaderCell,
		Cell: InternalCell,
	},
);

declare namespace Table {
	type Ref = TableInstance<any, any>

	interface Props extends TableProps<any, any> {
		onRowClick?: Dispatch<any>;
		onRowDoubleClick?: Dispatch<any>;
	}

	namespace Context {
		type Value = InternalContext.Value;
	}

	namespace Cell {
		type PropsBase = InternalCell.PropsBase
		type Props = InternalCell.Props
	}
}

export default Table;
