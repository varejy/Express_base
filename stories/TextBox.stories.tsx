import React from "react";
import { Meta, StoryObj } from "@storybook/react";
import { Column, TextBox } from "../src";

const meta: Meta<typeof TextBox.TextBox> = {
    title: 'Inputs/TextBox',
    component: TextBox.TextBox,
  };
  
export default meta;

type Story = StoryObj<typeof TextBox.TextBox>;

export const Default: Story = {
};

export const Authorization: Story = {
  render: (args) => (
    <Column gaps="10px">
      <TextBox.TextBox {...args} type="email" name="login" />
      <TextBox.TextBox {...args} type="password" name="password" />
    </Column>
  )
};
