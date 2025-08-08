import styled from "styled-components";
import { Meta, StoryObj } from "@storybook/react";
import { FC } from "react";
import React from "react";
import { Button } from "../src";

const Block = styled.div`
  width: 20px;
  height: 20px;
  background: gray;
`

const meta: Meta<typeof Button.Button> = {
    title: 'Inputs/Button',
    component: Button.Button,
  };
  
export default meta;

type Story = StoryObj<typeof Button.Button>;

export const Primary: Story = {
    args: {
        text: "Primary Button",
        variant: "primary",

        onClick: () => console.log("Primary button click"),
    },
};

export const Secondary: Story = {
    args: {
        text: "Secondary Button",
        variant: "secondary",

        onClick: () => console.log("Secondary button click"),
    },
};

export const Negative: Story = {
    args: {
        text: "Negative Button",
        variant: "negative",

        onClick: () => console.log("Negative button click"),
    },
};

export const White: Story = {
    args: {
        text: "White Button",
        variant: "white",

        onClick: () => console.log("White button click"),
    },
};
