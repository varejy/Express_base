import { extend } from "lodash";
import React, { forwardRef, PropsWithChildren, useCallback, useRef, useState } from "react";
import { TileLayer } from "react-leaflet";
import StyleProps from "../../types/StyleProps";
import { LatLngExpression, Map as LeafletMap } from "leaflet";
import { ZoomController } from "./components/ZoomController";
import { CenterController } from "./components/CenterController";
import { MapBase } from "./components/MapBase";
import { Root } from "./components/Root";
import InternalPolygonEditor from "./components/PolygonEditor";
import useSize from "../../hooks/useSize";
import { setRefValue } from "../../utils/react";
import useChanged from "../../hooks/useChanged";
import useReactiveRef from "../../hooks/useReactiveRef";

const Map = extend(
  forwardRef<LeafletMap, Map.Props>(({
    children,
  
    style,
    className,
  
    language,
  
    tileURL,
  
    center,
    onChangeCenter,
  
    maxZoom,
    minZoom,
    zoom,
    onChangeZoom,
  
    onInit,
    onReady,
  }, ref) => {
    language = language ?? 'uk'
    tileURL = tileURL ?? `https://tms2.visicom.ua/2.0.0/planet3/base/{z}/{x}/{y}.png?lang=${language}`
  
    const onReadyCalledRef = useRef(false)
  
    const [rootRef, rootRefSetter] = useReactiveRef<HTMLDivElement | null>(null)
    const root = rootRef.current
  
    const rootSize = useSize(root)
  
    const [map, setMap] = useState<LeafletMap | null>(null)
  
    useChanged(() => {
      if (!map)
        return
  
      map.invalidateSize()
  
      // Will be not called if onReady has changed.
      if (!onReadyCalledRef.current) {
        onReady?.()
  
        onReadyCalledRef.current = true
      }
    }, [map, rootSize.width, rootSize.height], true)
  
    const whenCreated = useCallback(
      (map: LeafletMap) => {
        setMap(map)
  
        onInit?.call(null, map)
  
        setRefValue(ref, map)
      },
      [onInit],
    )
  
    return (
      <Root ref={rootRefSetter}>
        <MapBase
          style={style}
          className={className}
  
          center={center}
  
          doubleClickZoom={false}
          zoom={zoom}
          zoomControl={false}
  
          minZoom={minZoom}
          maxZoom={maxZoom}
  
          whenCreated={whenCreated}
        >
          <CenterController
            onChangeCenter={onChangeCenter}
          />
  
          <ZoomController
            onChangeZoom={onChangeZoom}
          />
  
          <TileLayer
            url={tileURL}
            subdomains="123"
  
            maxZoom={maxZoom}
            minZoom={minZoom}
  
            tms
          />
          {children}
        </MapBase>
      </Root>
    );
  }),
  {
    PolygonEditor: InternalPolygonEditor,
  }
)

declare namespace Map {
    interface Props extends PropsWithChildren, StyleProps {
      language?: string

      tileURL?: string
    
      center: LatLngExpression
      onChangeCenter?: (coordinates: LatLngExpression) => void
    
      maxZoom?: number
      minZoom?: number
      zoom?: number
      onChangeZoom?: () => void
    
      onInit?: (map: LeafletMap) => void
      onReady?: () => void
    }

    namespace PolygonEditor {
      type Value = InternalPolygonEditor.Value
      type Props = InternalPolygonEditor.Props
      type Controller = InternalPolygonEditor.Controller

      namespace Controller {
        type Context = InternalPolygonEditor.Controller.Context
      }
    }
}

export default Map
