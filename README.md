# Storybook 101

A component library project built with React, Vite, and Storybook to demonstrate best practices for building and documenting reusable UI components.

## Features

- ⚛️ **React** components with functional approach
- 💅 **Styled Components** for CSS-in-JS styling
- 📖 **Storybook** for component documentation and visualization
- 🎨 **Design Tokens** system for consistent theming
- 📦 **Vite** for fast development and optimized builds
- ✨ **ESLint** for code quality

## Project Structure

```
src/
├── components/
│   ├── button.jsx              # Button component
│   ├── Button.styles.js        # Button styles
│   ├── avatar.jsx              # Avatar component
│   ├── Avatar.styles.js        # Avatar styles
│   └── tokens.js               # Design tokens
└── stories/
    ├── Button.stories.js       # Button stories
    └── Avatar.stories.js       # Avatar stories
```

## Components

### Button
A versatile button component with two variants (Primary and Secondary).

**Props:**
- `label` (string, required): Button text
- `variant` (string): `Primary` or `Secondary` (default: `Primary`)
- `onClick` (function): Click handler

### Avatar
A circular avatar component for displaying user profiles with initials or images.

**Props:**
- `initials` (string): User initials to display
- `src` (string): Image URL
- `size` (string): `sm`, `md`, or `lg` (default: `md`)
- `backgroundColor` (string): Background color

## Getting Started

### Install Dependencies
```bash
npm install
```

### Development
```bash
npm run dev
```

### Storybook
```bash
npm run storybook
```

Open [http://localhost:6006](http://localhost:6006) to view components in Storybook.

### Build
```bash
npm run build
```

### Build Storybook
```bash
npm run build-storybook
```

## Design Tokens

All styling values are centralized in `src/components/tokens.js` including:
- Colors (primary, secondary, success, danger, warning, neutral)
- Spacing (xs, sm, md, lg, xl, xxl)
- Font sizes and weights
- Border radius
- Transitions
- Shadows

## Scripts

- `npm run dev` - Start development server with Vite
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build
- `npm run storybook` - Start Storybook dev server
- `npm run build-storybook` - Build Storybook for deployment

## Technologies Used

- React 19
- Vite
- Styled Components
- Storybook 10
- PropTypes
- Vitest (testing)

## License

MIT
