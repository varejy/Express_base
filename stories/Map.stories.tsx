import { Meta, StoryObj } from '@storybook/react';
import { Flex, Map, useChanged } from "../src";
import styled, { createGlobalStyle } from 'styled-components';
import { FC, useState } from 'react';
import { LatLngBounds, Map as LeafletMap } from "leaflet"
import React from 'react';
import { delay } from '../src/utils/react';
import { Marker } from 'react-leaflet';

const GlobalStyles = createGlobalStyle`
  html,
  body,
  #storybook-root {
    width: 100%;
    height: 100%;

    overflow: hidden;
  }
`

const StyledMap = styled(Map)`
  .disabled-polygon {
    cursor: not-allowed;
  }
`

const meta: Meta<typeof Map> = {
  title: 'Map/Map',
  component: Map,
  parameters: {
    sourceLink: 'https://unpkg.com/leaflet@1.0.1/dist/leaflet.css'
  },
  args: {
    center: [50.455002, 30.511284],
    zoom: 11
  }
};

export default meta;

type Story = StoryObj<typeof Map>;

export const Default: Story = {
  render: (args) => <Template {...args} />
};

const Template: FC<Map.Props> = ({ ...args }) => {
  const [polygons] = useState<Map.PolygonEditor.Value>([
    {
      id: "test1",
      name: "Test 1",
      vertices: [
        [50.35, 30.3],
        [50.6, 30.4],
        [50.45, 30.7],
      ],
      creating: true,
    },
    {
      id: "test2",
      name: "Test 2",
      vertices: [
        [50.35, 31.3],
        [50.6, 31.4],
        [50.45, 31.7],
      ],
      color: "#20FF20",
    },
    {
      id: "test3",
      name: "Test 3",
      vertices: [
        [50.35, 29.3],
        [50.6, 29.4],
        [50.45, 29.7],
      ],
      disabled: true,
    },
  ])
  
  const [map, setMap] = useState<LeafletMap | null>(null)
  const [mapReady, setMapReady] = useState(false)

  useChanged(() => {
    if (!map || !mapReady)
      return

    map.fitBounds(new LatLngBounds(polygons[0].vertices), {
      padding: [20, 20],
    })
  }, [map, mapReady], true)

  return (
    <>
      <GlobalStyles />
  
      <link rel="stylesheet" href="https://unpkg.com/leaflet@1.0.1/dist/leaflet.css" />
  
      <link rel="stylesheet" href="//cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/leaflet.min.css" />
      <link rel="stylesheet" href="//cdnjs.cloudflare.com/ajax/libs/leaflet.draw/1.0.4/leaflet.draw.css" />
  
      <Flex
        maxedWidth
        maxedHeight
  
        sizes="1fr"
      >
        <div>
          <StyledMap
            onInit={delay(setMap)}
            onReady={() => {
              delay(setMapReady)(true)
            }}
          
            {...args}
          >
            <Map.PolygonEditor
              value={polygons}
              selected={"test1"}
              editing
            />
            <Marker position={args.center} />
          </StyledMap>
        </div>
      </Flex>
    </>
  )
}

// export const Default = Template.bind({});

// Default.args = {
//   center: [50.455002, 30.511284],
//   zoom: 11
// }
