# React Components UI Library

A modern, TypeScript-based React component library built with Tailwind CSS.

## 🚀 Quick Start

```bash
npm install
npm start          # Start development server
npm test           # Run tests
npm run storybook  # Start Storybook
npm run build      # Build for production
```

## 📦 Components

### InputField
A versatile input component with multiple variants and features.

**Features:**
- Multiple variants: `filled`, `outlined`, `ghost`
- Sizes: `sm`, `md`, `lg`
- Password visibility toggle
- Loading states
- Error handling
- Clearable inputs

**Usage:**
```jsx
import { InputField } from './components';

<InputField
  label="Email"
  type="email"
  placeholder="Enter your email"
  variant="outlined"
  size="md"
/>
```

### DataTable
A feature-rich data table component.

**Features:**
- Sortable columns
- Row selection
- Loading states
- Empty state handling
- Responsive design
- TypeScript generic support

**Usage:**
```jsx
import { DataTable } from './components';

const columns = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email' },
];

<DataTable
  data={userData}
  columns={columns}
  selectable={true}
  onRowSelect={(rows) => console.log(rows)}
/>
```

## 🛠️ Development

### Project Structure
```
src/
├── components/
│   ├── InputField/
│   │   ├── InputField.tsx
│   │   ├── InputField.test.tsx
│   │   └── index.ts
│   ├── DataTable/
│   │   ├── DataTable.tsx
│   │   ├── DataTable.test.tsx
│   │   └── index.ts
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   ├── classNames.ts
│   │   └── index.ts
│   └── index.ts
├── stories/
│   ├── InputField.stories.ts
│   └── DataTable.stories.ts
└── ...
```

### Tech Stack
- **React 19** - UI Framework
- **TypeScript** - Type Safety
- **Tailwind CSS** - Styling
- **Vitest** - Testing
- **Storybook** - Component Documentation
- **React Icons** - Icon Library

### Testing
```bash
npm test              # Run all tests
npm test -- --watch   # Run tests in watch mode
npm test -- --ui      # Run tests with UI
```

### Storybook
```bash
npm run storybook        # Start Storybook dev server
npm run build-storybook  # Build Storybook for production
```

## 📝 Contributing

1. Create a new component in `src/components/`
2. Add TypeScript interfaces
3. Write comprehensive tests
4. Create Storybook stories
5. Update this README

## 📄 License

MIT License - see LICENSE file for details.
