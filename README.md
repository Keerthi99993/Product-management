## PaisaWapas — Products Catalog (MERN + Vite + Tailwind + shadcn/ui)

This repository contains a simple yet polished product catalog built with a MERN-style stack. The frontend is a React app bootstrapped with Vite, styled using Tailwind CSS and component primitives from Radix UI via shadcn/ui. The backend is an Express API with MongoDB via Mongoose.

### Tech Stack
- **Frontend**: React 19, Vite 7, React Router, Axios
- **UI/UX**: Tailwind CSS, shadcn/ui (Radix UI primitives), lucide-react icons, Framer Motion animations
- **Backend**: Node.js, Express 5, Mongoose 8
- **Infra/Other**: Dotenv, CORS

### Project Structure
```
PaisaWapas/
  backend/
    index.js                 # Express server entry
    models/Product.js        # Mongoose Product model
    routes/products.js       # CRUD routes for products
  frontend/
    src/
      components/            # Reusable UI components
        ProductCard.jsx
        ProductForm.jsx
        SearchFilters.jsx
        ui/                  # shadcn/ui components (card, button, input, etc.)
      entities/Product.js    # API client for Product resource
      utils/index.js         # Routing helpers (createPageUrl)
      pages/                 # Route pages (Home, Products, Add/Edit, Details)
      App.jsx, Layout.jsx, main.jsx
    vite.config.js           # Path alias '@' → 'src'
    tailwind.config.js       # Tailwind setup
```

### Why Vite + Tailwind + shadcn/ui (Radix)
- **Vite**: Fast dev server, instant HMR, optimized build.
- **Tailwind**: Utility-first styling for consistent, responsive UI.
- **shadcn/ui + Radix**: Accessible primitives (Dialog, Dropdown, Select, etc.) with composable APIs; we use the headless components and style them with Tailwind.
- **Framer Motion**: Lightweight animations for polished transitions.

### Data Model
`Product` fields:
- `name` (string, required)
- `price` (number, required)
- `description` (string, required)
- `category` (enum: electronics, clothing, home, books, sports, beauty, toys, food, automotive, other)
- `image_url` (string, optional)
- `in_stock` (boolean, default true)

### API Overview (backend/routes/products.js)
- `GET /api/products` — list with filters: `search`, `category`, `sortBy` (name|price|category|created_date), `order` (asc|desc)
- `GET /api/products/:id` — get by id
- `POST /api/products` — create
- `PUT /api/products/:id` — update
- `DELETE /api/products/:id` — delete

### Frontend Data Flow
- `src/entities/Product.js` wraps Axios with a base URL from `VITE_API_BASE_URL`. It normalizes MongoDB `_id` to `id`.
- Pages use `Product.list/get/create/update/delete` and render UI components.
- UI components use shadcn primitives from `src/components/ui/*` (e.g., `Card`, `Button`, `Select`, `AlertDialog`).
- Animations via `framer-motion` on lists and dialogs.

### Local Development
1) Backend
```
cd backend
npm install
cp .env.example .env   # or create a .env file
# .env needs: MONGO_URI=mongodb://localhost:27017/paisawapas
npm run dev            # nodemon index.js
```
The API runs at `http://localhost:5000` with routes under `/api`.

2) Frontend
```
cd frontend
npm install
# Create .env file (optional if you use defaults)
# VITE_API_BASE_URL=http://localhost:5000/api
npm run dev
```
The app runs at `http://localhost:5173` by default.

### Build & Run
- Backend: `npm start` in `backend/`.
- Frontend: `npm run build` then `npm run preview` in `frontend/`.

### Notable Implementation Details
- **Path alias**: `@` resolves to `frontend/src` via `vite.config.js`.
- **Routing helper**: `createPageUrl(name)` centralizes page paths in `src/utils/index.js`.
- **Validation**: `ProductForm` performs client-side validation and shows inline errors via shadcn `Alert`.
- **Deletion UX**: `ProductCard` uses `AlertDialog` for a11y-compliant confirmations.
- **Filtering & Sorting**: `Products` page controls `search`, `category`, `sortBy`, `order` and requests filtered results from API.
- **Animations**: Grid list and dialog transitions use `framer-motion` for smooth feedback.

### Environment Variables
- Backend (`backend/.env`):
  - `MONGO_URI`: MongoDB connection string
  - `PORT` (optional, default 5000)
- Frontend (`frontend/.env`):
  - `VITE_API_BASE_URL` (default `http://localhost:5000/api`)

### How This Was Cleaned
- Removed duplicate components under `frontend/components` since canonical versions live in `frontend/src/components`.
- Verified imports target `@/components/*` or relative to `src` per Vite alias.
- No functional code was removed from `backend/` or `frontend/src/`.

### Extending Further
- Add authentication (JWT) and protected routes.
- Add pagination and server-side sorting.
- Upload images (S3/Cloudinary) instead of URL field.
- Add unit/integration tests (Vitest/React Testing Library, Supertest for API).

### Scripts Quick Reference
- Backend: `npm run dev`, `npm start`
- Frontend: `npm run dev`, `npm run build`, `npm run preview`

### Credits
- UI components inspired by shadcn/ui and Radix primitives.
- Icons from lucide-react.

