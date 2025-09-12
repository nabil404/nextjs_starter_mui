# Agent Guidelines for Next.js + MUI Project

## Build Commands
- `yarn dev` - Start development server with Turbopack
- `yarn build` - Build production bundle with Turbopack
- `yarn start` - Start production server
- `yarn lint` - Run ESLint (no test framework configured yet)

## Code Style Guidelines

### TypeScript
- Strict mode enabled - use explicit types, no `any`
- Path aliases: `@/*` maps to `./src/*`
- Target: ES2017, Module: ESNext

### Imports
- Use absolute imports with `@/` prefix for internal modules
- Group imports: React, then external libraries, then internal modules
- Type imports: `import type { ComponentProps } from 'react'`

### Naming Conventions
- Components: PascalCase (e.g., `UserProfile`)
- Functions: camelCase (e.g., `handleSubmit`)
- Files: kebab-case for components (e.g., `user-profile.tsx`)
- CSS modules: camelCase classes (e.g., `pageContainer`)

### React Patterns
- Use functional components with hooks
- Prefer `const` for component declarations
- Explicit return types for component props
- Use `React.ReactNode` for children props

### Error Handling
- Use try/catch for async operations
- Leverage TypeScript's strict null checks
- Handle loading/error states in components

### Styling
- CSS modules for component-specific styles
- CSS variables for theming (`--foreground`, `--background`)
- Box-sizing: border-box globally applied
- Responsive design with CSS media queries

### ESLint Rules
- Extends: `next/core-web-vitals`, `next/typescript`
- Ignores: `node_modules/`, `.next/`, `out/`, `build/`, `next-env.d.ts`