import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Section } from "./Section";

const meta: Meta<typeof Section> = {
  title: "Primitives/Section",
  component: Section,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof Section>;

export const Default: Story = {
  args: {
    children: React.createElement(
      "div",
      null,
      React.createElement("h2", { className: "text-2xl font-light text-white mb-4" }, "Section Title"),
      React.createElement("p", { className: "text-muted" }, "Section content goes here."),
    ),
  },
};
