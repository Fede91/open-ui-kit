import type { Meta, StoryObj } from "@storybook/react";
import { FAQ } from "./FAQ";

const meta: Meta<typeof FAQ> = {
  title: "Landing/FAQ",
  component: FAQ,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof FAQ>;

export const Default: Story = {
  args: {
    items: [
      {
        question: "What is OPEN/?",
        answer: "OPEN/ is an ecosystem of open-source tools for indie builders.",
      },
      {
        question: "Is it free?",
        answer: "Self-hosted versions are free forever. Cloud versions will be paid.",
      },
      {
        question: "Can I contribute?",
        answer: "Yes. All tools are open source and accept contributions.",
      },
    ],
  },
};
