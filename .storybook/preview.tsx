import type { Preview } from "@storybook/react";
import React from "react";
import { Icon } from "../src";

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
  decorators: [
    (Story) => (
      <>
        <Icon.Provider />
        <Story />
      </>
    ),
  ],
};

export default preview;
