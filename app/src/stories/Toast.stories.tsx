import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Toast } from '../components/Toast/Toast';

const meta: Meta <typeof Toast> = {
  title: 'Example/Toast',
  component: Toast,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj <typeof Toast>;

export const Success: Story = {
  args: {
    id: 1,
    title: 'Success',
    message: 'Message sent :)',
    duration: 3000,
    type: 'success',
  },
};

export const Info: Story = {
  args: {
    id: 2,
    title: 'Info',
    message: 'You need to check your email',
    duration: 4000,
    type: 'info',
  },
};

export const Warning: Story = {
  args: {
    id: 3,
    title: 'Warning',
    message: 'Dont do this!',
    duration: 5000,
    type: 'warning',
  },
};

export const Error: Story = {
  args: {
    id: 4,
    title: 'Error',
    message: "You're done",
    duration: 5500,
    type: 'error',
  },
};
