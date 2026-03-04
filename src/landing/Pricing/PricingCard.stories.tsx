import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { PricingCard } from "./PricingCard";
import { Terminal, Cloud as CloudIcon } from "lucide-react";

const meta: Meta<typeof PricingCard> = {
  title: "Landing/PricingCard",
  component: PricingCard,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof PricingCard>;

export const SelfHosted: Story = {
  args: {
    icon: React.createElement(Terminal, { className: "w-6 h-6 text-muted" }),
    title: "Self-Hosted",
    subtitle: "DOCKER_IMAGE",
    badge: "Coming Soon",
    features: [
      { label: "Full data control" },
      { label: "Community support" },
      { label: "Manual updates" },
    ],
    price: "$0",
    priceSuffix: "/ forever",
  },
};

export const CloudPlan: Story = {
  name: "Cloud (Highlighted)",
  args: {
    icon: React.createElement(CloudIcon, { className: "w-6 h-6 text-white" }),
    title: "OPEN/ CLOUD",
    subtitle: "MANAGED_INSTANCE",
    badge: "Coming Soon",
    badgeAccent: true,
    highlighted: true,
  },
};
