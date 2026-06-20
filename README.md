# ShopWave — E-Commerce React App

A full-featured e-commerce front-end built with **React 19** and **Tailwind CSS v4**, consuming the [Route E-Commerce REST API](https://ecommerce.routemisr.com). Includes authentication, product browsing, cart management, and protected routes.

## ✨ Features

- **Authentication** — Sign up / Sign in with Formik + Yup validation, JWT token stored in `localStorage`
- **Protected Routes** — Pages like Home, Products, Categories, Brands, and Cart are only accessible to logged-in users
- **Product Catalog** — Browse all products, view categories and brands, see recently viewed products
- **Product Details** — Dedicated page per product with a related-products section
- **Shopping Cart** — Add, update quantity, and remove items via global Cart Context
- **Sliders & Carousels** — Home page hero slider and categories slider (`react-slick` / `swiper`)
- **Toast Notifications** — User feedback via `react-hot-toast`
- **404 Page** — Custom Not Found page for unmatched routes
- **Responsive UI** — Styled with Tailwind CSS v4 and Flowbite React components
- **Icons** — Font Awesome icon set

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Library | React 19 |
| Build Tool | Vite |
| Styling | Tailwind CSS v4, Flowbite React |
| Routing | React Router DOM v7 |
| Forms & Validation | Formik, Yup |
| HTTP Client | Axios |
| State Management | React Context API |
| Icons | Font Awesome |
| Sliders | react-slick, Swiper |
| Notifications | react-hot-toast |
| Linting | ESLint |

## 📂 Project Structure

```
src/
├── Components/
│   ├── About/              # About page
│   ├── Barnds/              # Brands listing
│   ├── Cart/                 # Shopping cart page
│   ├── Categories/          # Categories listing
│   ├── CategoriesSlider/   # Home page categories slider
│   ├── Context/              # Global Context providers (User, Cart, Counter)
│   ├── Footer/                # App footer
│   ├── Home/                # Home / landing page
│   ├── Layout/                # Shared layout (Navbar + Outlet + Footer)
│   ├── Login/                  # Login page
│   ├── MainSlider/         # Home page hero slider
│   ├── Navbar/               # Navigation bar
│   ├── Notfound/             # 404 page
│   ├── ProductDetails/    # Single product details page
│   ├── Products/            # All products listing
│   ├── ProtectedRoute/    # Route guard for authenticated pages
│   ├── RecentProducts/   # Recently viewed products section
│   └── Register/             # Sign up page
├── assets/                      # Images used across the app
├── App.jsx                     # App entry: router + context providers
├── main.jsx                    # React DOM render entry point
├── App.css / index.css       # Global styles
```

## 🔌 API

The app consumes the public **[Route E-Commerce API](https://ecommerce.routemisr.com)**:

| Endpoint | Used For |
|---|---|
| `POST /api/v1/auth/signup` | User registration |
| `POST /api/v1/auth/signin` | User login |
| `GET /api/v1/products` | All products / recent products |
| `GET /api/v1/products/:id` | Single product details |
| `GET /api/v1/categories` | Categories list | 
| `GET /api/v1/brands` | Brand list | 
| `GET/POST/PUT/DELETE /api/v1/cart` | Cart operations |

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or later recommended)
- npm

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd e-commerce-fixed

# Install dependencies
npm install

# Run the development server
npm run dev
```

The app will be available at `http://localhost:5173` (default Vite port).

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server with HMR |
| `npm run build` | Build the app for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint checks |

## 🧭 Routes

| Path | Page | Access |
|---|---|---|
| `/` | Home | Protected |
| `/categories` | Categories | Protected |
| `/brands` | Brands | Protected |
| `/cart` | Cart | Protected |
| `/products` | Products | Protected |
| `/productdetails/:id/:category` | Product Details | Protected |
| `/login` | Login | Public |
| `/register` | Register | Public |
| `*` | 404 Not Found | Public |

## 📌 Notes

- This project was built as a portfolio piece to practice real-world React concepts: Context API for global state, protected routing, form validation, and consuming a third-party REST API.
- Tailwind CSS v4 is integrated via the `@tailwindcss/vite` plugin (no separate config file needed).

## 👤 Author

Built by **Abdelrhman** — Frontend Developer (React).