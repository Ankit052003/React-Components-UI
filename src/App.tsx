import { useState } from 'react'
import { InputField } from './components/InputField'
import { DataTable } from './components/DataTable'

const sampleData = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'User', status: 'Inactive' },
  { id: 3, name: 'Carol Davis', email: 'carol@example.com', role: 'User', status: 'Active' },
];

const columns = [
  { key: 'name', title: 'Name', dataIndex: 'name' as const, sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email' as const, sortable: true },
  { key: 'role', title: 'Role', dataIndex: 'role' as const, sortable: false },
  { key: 'status', title: 'Status', dataIndex: 'status' as const, sortable: true },
];

function App() {
  const [inputValue, setInputValue] = useState('');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          React Components Demo
        </h1>
        
        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
            InputField Component
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField
              label="Email"
              placeholder="Enter your email"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <InputField
              label="Password"
              placeholder="Enter password"
              type="password"
            />
            <InputField
              label="Search"
              placeholder="Search..."
              variant="ghost"
              clearable
            />
            <InputField
              label="Error State"
              placeholder="This has an error"
              errorMessage="This field is required"
              invalid
            />
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
            DataTable Component
          </h2>
          <DataTable
            data={sampleData}
            columns={columns}
            selectable
            onRowSelect={(rows) => console.log('Selected rows:', rows)}
          />
        </section>
      </div>
    </div>
  )
}

export default App
