import { Meta, StoryObj } from "@storybook/react";
import { MultilineTextBox } from "../src";

const meta: Meta<typeof MultilineTextBox> = {
    title: 'Inputs/MultilineTextBox',
    component: MultilineTextBox,
  };
  
export default meta;

type Story = StoryObj<typeof MultilineTextBox>;

export const Default: Story = { };
