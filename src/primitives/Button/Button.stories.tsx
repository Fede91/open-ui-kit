import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Primitives/Button",
  component: Button,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: { children: "DEPLOY", variant: "primary" },
};

export const Secondary: Story = {
  args: { children: "GITHUB", variant: "secondary" },
};

export const AsLink: Story = {
  args: { children: "VISIT", href: "#", variant: "primary" },
};
