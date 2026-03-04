import type { Meta, StoryObj } from "@storybook/react";
import { Header } from "./Header";

const meta: Meta<typeof Header> = {
  title: "Landing/Header",
  component: Header,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof Header>;

export const Default: Story = {
  args: {
    logo: "OPEN/",
    nav: [
      { label: "MANIFEST", href: "#manifest" },
      { label: "TOOLS", href: "#tools" },
      { label: "ACCESS", href: "#pricing" },
    ],
  },
};

export const NoNav: Story = {
  args: { logo: "ACME/", nav: [] },
};
