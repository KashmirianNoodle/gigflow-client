# GigFlow Frontend

React + Vite frontend for GigFlow marketplace with real-time updates.

## Tech Stack
- React
- Vite
- Tailwind CSS
- Axios
- Socket.io Client
- React Router v6

## Environment Variables

Create `.env.production`:

```
VITE_API_URL=https://your-backend-domain.com
VITE_SOCKET_URL=https://your-backend-domain.com
```

## Install & Run

```
npm install
npm run dev
npm run build
```

## Features
- Login / Register
- Protected Dashboard
- Post Gigs
- Search & Filter Gigs
- Bid on Gigs
- Review & Hire Freelancers
- Real-time hire notifications

## Deployment Notes
- Deploy `dist/` folder
- Enable SPA rewrite (index.html fallback)
- Frontend must use HTTPS if backend does