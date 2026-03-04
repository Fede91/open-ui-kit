import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "./Badge";

const meta: Meta<typeof Badge> = {
  title: "Primitives/Badge",
  component: Badge,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Live: Story = { args: { status: "live" } };
export const Beta: Story = { args: { status: "beta" } };
export const Dev: Story = { args: { status: "dev" } };
export const CustomLabel: Story = {
  args: { status: "beta", label: "PREVIEW" },
};
