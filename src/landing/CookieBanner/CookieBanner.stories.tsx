import type { Meta, StoryObj } from "@storybook/react";
import { CookieBanner } from "./CookieBanner";

const meta: Meta<typeof CookieBanner> = {
  title: "Landing/CookieBanner",
  component: CookieBanner,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof CookieBanner>;

export const Default: Story = {
  args: {
    storageKey: "storybook_consent",
    delay: 0,
  },
};
