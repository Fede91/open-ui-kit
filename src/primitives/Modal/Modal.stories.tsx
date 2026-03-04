import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Modal } from "./Modal";

const meta: Meta<typeof Modal> = {
  title: "Primitives/Modal",
  component: Modal,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof Modal>;

export const Default: Story = {
  args: {
    title: "Terms of Service",
    onClose: () => {},
    children: React.createElement(
      "div",
      { className: "space-y-4 text-sm text-muted" },
      React.createElement("p", null, "This is the modal body content. It supports any React node."),
      React.createElement("p", null, "Scroll for overflow behavior."),
    ),
  },
};
