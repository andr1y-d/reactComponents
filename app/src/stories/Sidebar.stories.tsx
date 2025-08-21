import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Sidebar } from '../components/Sidebar/Sidebar';

const meta: Meta <typeof Sidebar> = {
  title: 'Example/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj <typeof Sidebar>;

export const User: Story = {
  args: {
    options: [
      {
        label: "Home",
        path: "/",
      },
      {
        label: "Profile",
        path: "/profile",
        subOptions: [
          { label: "Edit Profile", path: "/profile/edit" },
          { label: "Settings", path: "/profile/settings" },
        ],
      },
      {
        label: "About",
        path: "/about",
      },
    ],
  },
};

export const Marketplace: Story = {
  args: {
    options: [
      {
        label: "Home",
        path: "/",
      },
      {
        label: "Profile",
        path: "/profile",
        subOptions: [
          { label: "Edit Profile", path: "/profile/edit" },
          { label: "Settings", path: "/profile/settings" },
        ],
      },
      {
        label: "Products",
        path: "/product",
        subOptions: [
          { label: "Electronic", path: "/product/electronic" },
          { label: "Mechanic", path: "/product/mechanic" },
          { label: "Food", path: "/product/food" },
          { label: "Healthcare", path: "/product/healthcare" },
          { label: "Clothes", path: "/product/clothes" },
          { label: "Other", path: "/product/other" },
        ],
      },
    ],
  },
};
