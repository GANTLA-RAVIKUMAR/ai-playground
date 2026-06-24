import type { Meta, StoryObj } from "@storybook/react";
import Button from "../components/Button";

const meta: Meta = {
  title: "Components/Button",
  component: Button,
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  args: {
    text: "Submit",
  },
};
