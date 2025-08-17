import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { DataTable } from '../DataTable';

const meta: Meta<typeof DataTable> = {
  title: 'Components/DataTable', // 🔹 make sure no other file uses this exact title
  component: DataTable,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleData = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'User', status: 'Inactive' },
  { id: 3, name: 'Carol Davis', email: 'carol@example.com', role: 'User', status: 'Active' },
];

const columns = [
  { key: 'name', title: 'Name', dataIndex: 'name' as const, sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email' as const, sortable: true },
  { key: 'role', title: 'Role', dataIndex: 'role' as const },
  { key: 'status', title: 'Status', dataIndex: 'status' as const },
];

export const Default: Story = {
  name: 'Default Table', // 🔹 give unique names if needed
  args: {
    data: sampleData,
    columns,
  },
};

export const Loading: Story = {
  name: 'Loading State',
  args: {
    data: sampleData,
    columns,
    loading: true,
  },
};

export const Empty: Story = {
  name: 'Empty State',
  args: {
    data: [],
    columns,
    emptyStateMessage: 'No users found',
  },
};

export const Selectable: Story = {
  name: 'Selectable Rows',
  args: {
    data: sampleData,
    columns,
    selectable: true,
  },
};
