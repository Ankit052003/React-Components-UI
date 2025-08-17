import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { DataTable } from "./DataTable"; 



const sampleData = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
];

const columns = [
  { key: 'name', title: 'Name', dataIndex: 'name' as keyof typeof sampleData[0] },
  { key: 'email', title: 'Email', dataIndex: 'email' as keyof typeof sampleData[0] },
];

describe('DataTable', () => {
  it('renders table with data', () => {
    render(<DataTable data={sampleData} columns={columns} />);
    
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Jane Smith')).toBeInTheDocument();
  });

  it('shows empty state when no data', () => {
    render(<DataTable data={[]} columns={columns} />);
    
    expect(screen.getByText('No data available')).toBeInTheDocument();
  });
});