import { Meta, StoryObj } from "@storybook/react";
import { MultiSelect } from "../src";

const meta: Meta<typeof MultiSelect> = {
    title: 'Inputs/MultiSelect',
    component: MultiSelect,
  };
  
export default meta;

type Story = StoryObj<typeof MultiSelect>;

export const Default: Story = {
  args: {
    options: [
      {
        key: "1",
        label: "Test 1",
        value: "1",
      },
      {
        key: "2",
        label: "Test 2",
        value: "2",
      },
      {
        key: "3",
        label: "Test 3",
        value: "3",
      },
      {
        key: "4",
        label: "Test 4",
        value: "4",
      },
    ],
  },
};
