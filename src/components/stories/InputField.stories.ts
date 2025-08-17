import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { InputField } from '../InputField';

const meta: Meta<typeof InputField> = {
  title: 'Components/InputField', 
  component: InputField,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['filled', 'outlined', 'ghost'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    type: {
      control: { type: 'select' },
      options: ['text', 'password', 'email'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Default Field', 
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
  },
};

export const Password: Story = {
  name: 'Password Field',
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter your password',
  },
};

export const WithError: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
    invalid: true,
    errorMessage: 'Please enter a valid email address',
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter your username',
    helperText: 'Username must be at least 3 characters long',
  },
};

export const Loading: Story = {
  name: 'Loading State',
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
    loading: true,
  },
};

export const Clearable: Story = {
  name: 'Clearable Field',
  args: {
    label: 'Search',
    placeholder: 'Type to search...',
    clearable: true,
    defaultValue: 'Sample text',
  },
};

export const Disabled: Story = {
  name: 'Disabled Field',
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
    disabled: true,
    defaultValue: 'Disabled field',
  },
};
