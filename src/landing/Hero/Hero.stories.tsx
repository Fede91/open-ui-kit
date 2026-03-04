import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Hero } from "./Hero";

const meta: Meta<typeof Hero> = {
  title: "Landing/Hero",
  component: Hero,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof Hero>;

export const Default: Story = {
  args: {
    tagline: "OPEN INDIE BUILDER",
    title: React.createElement(
      React.Fragment,
      null,
      "Build in public. ",
      React.createElement("br"),
      "Share real work. ",
      React.createElement("br"),
      React.createElement("span", { className: "text-muted" }, "Stay independent."),
    ),
    description: React.createElement(
      "p",
      { className: "text-muted" },
      "Talk openly about what you are building.",
    ),
  },
};
