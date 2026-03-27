# 🔑 FarmerConnect — Admin Panel

> Web-based admin dashboard for managing users, listings, and platform activity on FarmerConnect.

[![React](https://img.shields.io/badge/React-18-blue?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.x-purple?logo=vite)](https://vitejs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)](https://www.typescriptlang.org/)
[![TanStack Router](https://img.shields.io/badge/TanStack%20Router-1.x-red)](https://tanstack.com/router)

---

## 📌 About

The FarmerConnect Admin Panel is a separate React/Vite web application that shares the same backend as the mobile app. It gives platform administrators full visibility and control over users, crop listings, and orders — without touching the farmer/buyer mobile experience.

---

## 🏗️ Project Structure

```
src/
├── routes/               # TanStack Router — file-based routing
│   ├── __root.tsx        # Root layout (sidebar, topbar)
│   ├── index.tsx         # Dashboard (stats overview)
│   ├── farmers/          # Farmers list + detail
│   ├── buyers/           # Buyers list + detail
│   ├── listings/         # All listings + moderation
│   ├── orders/           # Orders overview
│   └── login.tsx         # Admin login (unprotected)
├── components/           # Reusable UI (tables, modals, stat cards)
├── hooks/                # TanStack Query hooks (useUsers, useListings, etc.)
├── lib/
│   ├── axios.ts          # Axios instance (admin token)
│   └── queryClient.ts    # TanStack Query client
├── store/                # Zustand (admin auth state)
├── types/                # Shared TypeScript types
└── utils/                # Formatters, date helpers
```

---

## 🛠️ Tech Stack

| Concern | Library |
|---|---|
| Framework | React 18 + Vite 5 |
| Language | TypeScript (strict) |
| Routing | TanStack Router v1 (file-based) |
| Server State | TanStack Query v5 |
| Client State | Zustand v5 |
| HTTP | Axios |
| Forms | React Hook Form + Zod v4 |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui |

---

## 🔑 Key Architectural Decisions

- **TanStack Router:** File-based routing with type-safe `createFileRoute`. Route-level data loaders used for prefetching.
- **Auth guard:** Admin-only protected routes via router context. Non-admin tokens are rejected at the API level too (role-guard middleware on backend).
- **Shared backend:** No separate admin server — the same Node.js/Express backend handles admin routes under `/api/v1/admin/*` with `ADMIN` role middleware.
- **State management:** Same pattern as mobile — TanStack Query for server state, Zustand for admin auth session.

---

## ✅ Implemented Features

### Dashboard
- [x] Total users count (farmers + buyers)
- [x] Total listings count
- [x] Total orders count

### User Management
- [x] Farmers list (paginated, searchable)
- [x] Buyers list (paginated, searchable)
- [x] Block / Unblock any user

### Listing Moderation
- [x] All listings view (with farmer info)
- [x] Filter by status (active, pending, removed)

### Orders
- [x] Orders overview (all orders across platform)


---

## ⚙️ Getting Started

### Prerequisites

- Node.js 20+
- Backend server running (see [farmer-marketplace-backend](https://github.com/mr-AnandShinde-358/farmer-marketplace-backend))

### Installation

```bash
git clone https://github.com/mr-AnandShinde-358/farmer-marketplace-admin.git
cd farmer-marketplace-admin
npm install
```

### Environment Variables

Create a `.env` file:

```env
VITE_API_BASE_URL=http://your-backend-url/api/v1
```

### Run

```bash
# Development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🚀 Deployment

Deployed on **Vercel** (or Netlify).

Steps:
1. Push the repo to GitHub
2. Import the project in Vercel
3. Set `VITE_API_BASE_URL` in environment variables
4. Deploy — build command: `npm run build`, output dir: `dist`

---

## 🔗 Related Repositories

| Repo | Description |
|---|---|
| [farmer-marketplace-backend](https://github.com/mr-AnandShinde-358/farmer-marketplace-backend) | Shared Node.js/Express API |
| [farmer-marketplace-mobile](https://github.com/mr-AnandShinde-358/farmer-marketplace-mobile) | React Native Expo app (Farmer + Buyer) |

---

## 👨‍💻 Author

**Anand Shinde** — Final Year Eomputer Engineering Student  
[GitHub](https://github.com/mr-AnandShinde-358)
