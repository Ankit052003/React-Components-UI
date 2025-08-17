# React Components UI Library

A modern, customizable React component library built with TypeScript, Tailwind CSS, and Storybook.

## 🚀 Features

- **TypeScript Support**: Fully typed components for better developer experience
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Storybook Integration**: Interactive component documentation and testing
- **Testing Ready**: Components come with comprehensive tests using Vitest
- **Dark Mode Support**: Built-in dark mode compatibility
- **Accessibility**: Components follow accessibility best practices
- **Tree Shaking**: Optimized for bundle size with ES modules

## 📦 Components

### InputField
A versatile input component with multiple variants and features:
- **Variants**: `outlined`, `filled`, `ghost`
- **Sizes**: `sm`, `md`, `lg`
- **Types**: `text`, `password`, `email`
- **Features**: Loading states, error handling, clearable, helper text
- **Icons**: Password visibility toggle, clear button

### DataTable
A powerful data table component with sorting and selection:
- **Sorting**: Clickable column headers for data sorting
- **Selection**: Single and multi-row selection support
- **Loading States**: Built-in loading spinner
- **Empty States**: Customizable empty data messages
- **Responsive**: Horizontal scrolling for mobile devices

## 🛠️ Installation

```bash
# Clone the repository
git clone https://github.com/Ankit052003/React-Components-UI.git

# Navigate to the project directory
cd React-Components-UI

# Install dependencies
npm install
```

## 🏃‍♂️ Quick Start

### Development
```bash
# Start the development server
npm start

# Run Storybook
npm run storybook

# Run tests
npm test

# Run tests with UI
npm run test:ui
```

### Build
```bash
# Build for production
npm run build

# Build Storybook
npm run build-storybook
```

## 📖 Usage

### InputField Component

```tsx
import { InputField } from './components/InputField';

function MyForm() {
  const [email, setEmail] = useState('');

  return (
    <InputField
      label="Email Address"
      type="email"
      placeholder="Enter your email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      variant="outlined"
      size="md"
    />
  );
}
```

### DataTable Component

```tsx
import { DataTable } from './components/DataTable';

const data = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
];

const columns = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
  { key: 'role', title: 'Role', dataIndex: 'role' },
];

function MyTable() {
  return (
    <DataTable
      data={data}
      columns={columns}
      selectable
      onRowSelect={(selectedRows) => console.log(selectedRows)}
    />
  );
}
```

## 🎨 Styling

This library uses Tailwind CSS for styling. Make sure to include Tailwind CSS in your project:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Add the Tailwind directives to your CSS:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## 🧪 Testing

The project uses Vitest for testing with React Testing Library:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

## 📚 Storybook

View and interact with components in Storybook:

```bash
npm run storybook
```

This will open Storybook at `http://localhost:6006` where you can:
- View all components and their variants
- Test different props and states
- Read auto-generated documentation
- Test accessibility features

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Component Props

### InputField Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | - | Controlled input value |
| `defaultValue` | `string` | - | Uncontrolled input default value |
| `onChange` | `function` | - | Change event handler |
| `label` | `string` | - | Input label text |
| `placeholder` | `string` | - | Placeholder text |
| `type` | `text \| password \| email` | `text` | Input type |
| `variant` | `outlined \| filled \| ghost` | `outlined` | Visual variant |
| `size` | `sm \| md \| lg` | `md` | Input size |
| `disabled` | `boolean` | `false` | Disabled state |
| `loading` | `boolean` | `false` | Loading state |
| `invalid` | `boolean` | `false` | Invalid state |
| `errorMessage` | `string` | - | Error message text |
| `helperText` | `string` | - | Helper text |
| `clearable` | `boolean` | `false` | Show clear button |

### DataTable Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `Array<T>` | - | Table data array |
| `columns` | `Column<T>[]` | - | Column definitions |
| `loading` | `boolean` | `false` | Loading state |
| `selectable` | `boolean` | `false` | Enable row selection |
| `onRowSelect` | `function` | - | Row selection handler |
| `emptyStateMessage` | `string` | `'No data available'` | Empty state message |

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - UI Library
- [TypeScript](https://www.typescriptlang.org/) - Language
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Storybook](https://storybook.js.org/) - Component Documentation
- [Vitest](https://vitest.dev/) - Testing Framework
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) - Testing Utilities

---

Made with ❤️ by [Ankit052003](https://github.com/Ankit052003)

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
