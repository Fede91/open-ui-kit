import type { Meta, StoryObj } from "@storybook/react";
import { Footer } from "./Footer";

const meta: Meta<typeof Footer> = {
  title: "Landing/Footer",
  component: Footer,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof Footer>;

export const Default: Story = {
  args: {
    links: [
      { label: "TERMS", onClick: () => {} },
      { label: "PRIVACY", onClick: () => {} },
      { label: "CONTACT", href: "https://example.com" },
    ],
  },
};
