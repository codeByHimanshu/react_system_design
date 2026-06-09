there are three types of folder structures

1 layer based/basic
2. features based
3. hybrid (layerd + features )

<!-- rules for this project  -->

# Project Rules

1. Each folder should have a single responsibility.
2. Each file should solve only one problem.

## Folder Structure

- Components → Reusable UI components
- Pages → Route pages/screens
- Services → API calls
- Hooks → Custom hooks
- Utils → Helper functions
- Assets → Images, icons, fonts

## Components

- Keep all components in `components/`
- Component names must be PascalCase

Examples:
- Header.jsx
- ProductCard.jsx
- UserProfile.jsx

## Pages

- Keep all pages in `pages/`
- One page per route

Examples:
- Home.jsx
- Login.jsx
- Dashboard.jsx

## Services

- Keep all API calls in `services/`
- Group related APIs in a single file

Example:

auth.js
- login
- signup
- logout
- resetPassword

user.js
- getUser
- updateUser

## Naming Rules

- Components → PascalCase
- Functions → camelCase
- Variables → camelCase
- Constants → UPPER_CASE

## File Extensions

- Components & Pages → `.jsx`
- Services → `.js`
- Utils → `.js`
- Hooks → `.js`

## Code Rules

- Avoid duplicate code
- Use meaningful names
- Keep components small
- Remove unused imports
- No API calls directly inside JSX

