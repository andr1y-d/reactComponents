import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Input } from '../components/Input/Input';

const meta: Meta <typeof Input> = {
  title: 'Example/Input',
  component: Input,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj <typeof Input>;

export const Text: Story = {
  args: {
    type: 'text',
  },
};

export const Password: Story = {
  args: {
    type: 'password',
  },
};

export const Number: Story = {
  args: {
    type: 'number',
  },
};
