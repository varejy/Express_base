import styled from "styled-components";
import { Flex } from "../src";
import { Meta, StoryObj } from "@storybook/react";
import { FC } from "react";
import React from "react";

const Block = styled.div`
  width: 20px;
  height: 20px;
  background: gray;
`

const meta: Meta<typeof Flex> = {
    title: 'Layout/Flex',
    component: Flex,
    parameters: {
      sourceLink: 'https://unpkg.com/leaflet@1.0.1/dist/leaflet.css'
    },
    argTypes: {
        sizes: {
            type: "string",
        },
        gaps: {
            type: "string",
        },
    },
  };
  
export default meta;

type Story = StoryObj<typeof Flex>;

export const Default: Story = {
    render: (args) => <Template {...args} />,
    args: {
        gaps: "1px*",
    }
};

const Template: FC<Flex.Props> = ({ ...args }) => (
    <Flex {...args}>
        {Array(500).fill(null).map(() => <Block />)}
    </Flex>
)
