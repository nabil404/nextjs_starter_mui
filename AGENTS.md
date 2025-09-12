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

## Component Structure Rules

When creating a React component with multiple concerns, organize it using this structure:

```bash
ComponentName/
├── ComponentName.tsx          # Main component implementation
├── styles.ts                  # Styled components and styling logic
├── constants.tsx              # Constants, mappings, and static data
└── index.ts                   # Public API exports
```

### File Responsibilities

1. **`ComponentName.tsx`** - Main component file
   - Contains the React component implementation
   - Imports and uses styled components from `styles.ts`
   - Imports constants from `constants.tsx`
   - Focuses purely on component logic and JSX structure

2. **`styles.ts`** - Styling concerns
   - Contains all `styled()` components
   - Imports necessary MUI components for styling
   - Exports styled components used by the main component
   - Keeps styling logic separate from component logic

3. **`constants.tsx`** - Static data and mappings
   - Contains constants, enums, and static data
   - Includes mappings (like icon mappings, label mappings)
   - Exports reusable constants
   - Can include React elements and complex data structures

4. **`index.ts`** - Public API
   - Re-exports the main component
   - Re-exports any constants that should be publicly available
   - Provides a clean import interface for consumers
   - Acts as the single entry point for the component
