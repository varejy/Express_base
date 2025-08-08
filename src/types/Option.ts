import React from "react";

export default interface Option<T> {
	key: React.Key
	label: string,
	value: T,
}