import { Meta, StoryObj } from "@storybook/react";
import { Stepper } from "../src";

const meta: Meta<typeof Stepper> = {
    title: 'Inputs/Stepper',
    component: Stepper,
  };
  
export default meta;

type Story = StoryObj<typeof Stepper>;

export const Default: Story = {};

export const Min: Story = {
  args: {
    min: 2,
  },
};

export const Max: Story = {
  args: {
    max: 10,
  },
};

export const MinMax: Story = {
  args: {
    min: 2,
    max: 10,
  },
};
