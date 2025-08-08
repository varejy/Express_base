import Leaflet, { LatLngTuple } from "leaflet";
import { Dispatch, Key, MutableRefObject, SetStateAction } from "react";

export interface Polygon {
	id: Key;
	name: string;
	vertices: LatLngTuple[];
	color?: string;
	creating?: boolean;
	editable?: boolean;
	disabled?: boolean;
}

export type PolygonList = Polygon[];

export interface CallbackContext {
	initializingRef: MutableRefObject<boolean>;
	setInternalPolygons: Dispatch<SetStateAction<PolygonList>>;

	selected: Key;
}

export type Element = Leaflet.Draw.Polygon | Leaflet.Polygon;
