import type { Preview } from "@storybook/react";
import React from "react";
import { ThemeProvider } from "../src/themes";
import "../src/styles.css";

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: "dark-terminal",
      values: [{ name: "dark-terminal", value: "#0B0B0C" }],
    },
    layout: "centered",
  },
  decorators: [
    (Story) => React.createElement(ThemeProvider, null, React.createElement(Story)),
  ],
};

export default preview;
