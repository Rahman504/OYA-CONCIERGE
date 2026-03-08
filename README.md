## Getting Started
1. Clone the repo.
2. Run `cp .env.example .env` and fill in the values.
3. Run `npm install`.
4. Run `npm run dev` for local development.
5. Run `npm run build` to verify the production pipeline.




## Folder Structure
src/
├── assets/          # Global static assets (images, icons, global CSS)
├── components/      # Shared, reusable UI components (Button, Input, Modal)
├── config/          # Environment variable validation and global constants
├── features/        # Main business logic (The core of the app)
│   ├── auth/        # Login, Signup, Auth hooks, Auth API
├── hooks/           # Shared React hooks (useLocalStorage, useDebounce)
├── layouts/         # Page wrappers (MainLayout, AuthLayout)
├── providers/       # Context providers (QueryClient, ThemeProvider)
├── routes/          # Centralized route definitions and Protected Routes
├── store/           # Global state management (Zustand/Redux stores)
├── utils/           # Helper functions (date formatting, axios instance)
├── App.tsx          # Root component & Route entry point
└── main.tsx         # Entry point for the React application