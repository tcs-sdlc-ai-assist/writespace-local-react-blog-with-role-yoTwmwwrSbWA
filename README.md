# WriteSpace

A local React blog platform with role-based access control. All data is stored in the browser's localStorage — no backend required.

## Tech Stack

- **Frontend**: React (JSX) with Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Data**: localStorage (no backend/database)
- **Deployment**: Vercel (static SPA)

## Getting Started

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
npm run preview
```

## Features

- Public landing page with hero, features, and latest posts preview
- User registration and login with role-based access
- Blog CRUD (create, read, update, delete) with ownership controls
- Admin dashboard with stats and user management
- Responsive design with Tailwind CSS
- Client-side routing with SPA support

## Project Structure

```
src/
├── components/
│   ├── Avatar.jsx
│   ├── BlogCard.jsx
│   ├── ProtectedRoute.jsx
│   ├── PublicNavbar.jsx
│   ├── StatCard.jsx
│   └── UserRow.jsx
├── utils/
│   ├── auth.js
│   └── storage.js
└── index.css
```

## Default Admin

- **Username**: admin
- **Password**: admin123

## License

This project is private and proprietary. All rights reserved.
