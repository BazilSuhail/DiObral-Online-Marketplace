<p align="center">
  <img src="public/diobral.webp" width="140" alt="DiObral logo" />
</p>

# DiObral Marketplace

[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)
[![Open Source Template](https://img.shields.io/badge/Open_Source-Template-blue?style=flat-square)](#contributing)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)](#contributing)
[![Maintained](https://img.shields.io/badge/Maintained%3F-yes-brightgreen?style=flat-square)](#author)

**An open-source, multi-vendor e-commerce frontend template** with a motion-rich storefront, retailer store pages, cart and checkout, order tracking, and an AI shopping assistant that can search products, manage the cart and place orders by voice or text.

Fork it, rebrand it, and build your own marketplace on top of it.

> [!IMPORTANT]
> This repository is the **frontend only**. It needs the **[DiObral Server](https://github.com/BazilSuhail/DiObral-Server/)** running (default `http://localhost:3000`) for products, accounts, orders and the assistant. The **[DiObral Mobile App](https://github.com/BazilSuhail/DiObral-Mobile-App)** is a separate project.

---

## Live App & Related Repositories

| Project | Link |
|---------|------|
| **Live app** | _add your deployed URL here_ |
| **This repo (frontend)** | [DiObral-Online-Marketplace](https://github.com/BazilSuhail/DiObral-Online-Marketplace) |
| **Server (API)** | [DiObral-Server](https://github.com/BazilSuhail/DiObral-Server/) |
| **Mobile app** | [DiObral-Mobile-App](https://github.com/BazilSuhail/DiObral-Mobile-App) |
| **Admin dashboard** | [DiObral-Admin](https://github.com/BazilSuhail/DiObral-Admin) |

> **DiObral** = *Digital* + *Obral* (Indonesian for "wholesale/market").

---

## Features

### Customer-Facing

| Feature | Description |
|---------|-------------|
| **Home Page** | Scroll-driven hero, featured collection, store spotlight, partner logos and motion-led sections |
| **Product Catalog** | Filtering by price and category, sorting, grid/list views, debounced search, URL-synced filters |
| **Product Details** | Image gallery with thumbnails, size selector, quantity stepper, related products and reviews |
| **Shopping Cart** | Quantity adjustments, live subtotal, discount and shipping totals, cart modal |
| **Checkout** | Multi-step checkout with shipping address, order summary and Stripe payment |
| **Order Tracking** | Order history, status (pending → shipped → delivered), order detail pages |
| **Wishlist** | Save favourites, heart toggle with animation, wishlist page |
| **Bundles** | Browse and buy curated bundles at a discount |
| **Reviews & Ratings** | Star ratings and written reviews for products and stores |
| **Authentication** | Sign up, sign in, profile management |

### AI Shopping Assistant

- **Voice or text**: type, or speak your request and see it transcribed
- **Agentic actions**: searches products, manages the cart and places orders through tool calls, with confirmation cards before anything is purchased
- **Persistent dock**: the assistant stays open while you navigate between pages
- **Session memory**: chat history is kept in `sessionStorage` for the current browser session

### Retailer-Facing

| Feature | Description |
|---------|-------------|
| **Store Discovery** | Browse all stores, search by name, open storefronts with stats and products |
| **Store Detail** | Store hero, product grid, bundles, categories, reviews, follow/unfollow |
| **Store Reviews** | Rate and review stores with aggregated metrics |

### Platform & UX

| Feature | Description |
|---------|-------------|
| **Responsive Design** | Mobile-first layouts for every screen size |
| **Motion Design** | Motion and GSAP animations for page transitions, scroll sections and hover effects |
| **Smooth Scrolling** | Lenis smooth scroll on the home page |
| **State Management** | Zustand stores for auth, cart and wishlist, with persistence |
| **Data Fetching** | TanStack Query for caching, background refetching and mutations |
| **Skeleton Loaders** | Loading states for products, orders, profile and store pages |

---

## Tech Stack

**Frontend:** [![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/) [![Vite](https://img.shields.io/badge/Vite-8.3.8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/) [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.5-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/) [![React Router](https://img.shields.io/badge/React_Router-7.18.5-CA4245?style=flat-square&logo=reactrouter&logoColor=white)](https://reactrouter.com/)

**State & data:** [![TanStack Query](https://img.shields.io/badge/TanStack_Query-5.107.1-FF4154?style=flat-square&logo=reactquery&logoColor=white)](https://tanstack.com/query) [![Zustand](https://img.shields.io/badge/Zustand-5.1.0-433E38?style=flat-square)](https://zustand.docs.pmnd.rs/) [![Axios](https://img.shields.io/badge/Axios-1.21.1-5A29E4?style=flat-square&logo=axios&logoColor=white)](https://axios-http.com/)

**Motion & UI:** [![Motion](https://img.shields.io/badge/Motion-12.43.0-ED5A9F?style=flat-square&logo=framer&logoColor=white)](https://motion.dev/) [![GSAP](https://img.shields.io/badge/GSAP-3.15.1-88CE02?style=flat-square&logo=greensock&logoColor=white)](https://gsap.com/) [![Lenis](https://img.shields.io/badge/Lenis-1.3.27-000000?style=flat-square)](https://lenis.darkroom.engineering/) [![React Icons](https://img.shields.io/badge/React_Icons-5.7.0-E91E63?style=flat-square)](https://react-icons.github.io/react-icons/)

**Payments:** [![Stripe.js](https://img.shields.io/badge/Stripe.js-9.17.0-635BFF?style=flat-square&logo=stripe&logoColor=white)](https://stripe.com/docs/js) [![Stripe React](https://img.shields.io/badge/Stripe_React-6.12.0-635BFF?style=flat-square&logo=stripe&logoColor=white)](https://stripe.com/docs/stripe-js/react)

**Tooling:** [![Oxlint](https://img.shields.io/badge/Oxlint-1.94.0-000000?style=flat-square)](https://oxc.rs/) [![Bun](https://img.shields.io/badge/Bun-1.3%2B-000000?style=flat-square&logo=bun&logoColor=white)](https://bun.sh/)

---

## Getting Started

### Prerequisites

| Tool | Version |
|------|---------|
| **Node.js** | Latest LTS |
| **Bun** | 1.3+ (the repo uses `bun.lock`) |
| **DiObral Server** | Running at `http://localhost:3000` ([setup guide](https://github.com/BazilSuhail/DiObral-Server/)) |

### 1. Clone and install

```bash
git clone https://github.com/BazilSuhail/DiObral-Online-Marketplace.git
cd DiObral-Online-Marketplace
bun install
```

### 2. Configure the environment

Create a `.env` file in the project root:

```env
VITE_API_BASE_URL=http://localhost:3000
```

### 3. Run it

```bash
bun run dev        # http://localhost:5173
bun run build      # production build
bun run preview    # serve the production build locally
bun run lint       # Oxlint
```

---

## Project Structure

```
DiObral-Online-Marketplace/
├── public/
│   ├── diobral.webp            # Brand mark
│   ├── home/                   # Home page assets (photos, video, sprite.svg)
│   └── logos/                  # Partner logos
├── src/
│   ├── api/                    # Axios client, useApiQuery / useApiMutation hooks
│   ├── components/
│   │   ├── assistant/          # AI shopping assistant (dock, chat, voice, cards)
│   │   ├── auth/               # Sign-in and sign-up layout and art
│   │   ├── cartModal/          # Cart slide-over
│   │   ├── checkout/           # Payment modal and Stripe payment
│   │   ├── home/               # Home page sections (hero, journey, gallery, ...)
│   │   ├── illustrations/      # Empty-state and 404 illustrations
│   │   ├── layout/             # Navbar and footer
│   │   ├── loaders/            # Skeleton loaders
│   │   ├── productDetails/     # Product gallery, purchase panel, star rating
│   │   ├── productReview/      # Review section
│   │   ├── searchModal/        # Search modal
│   │   └── ui/                 # Shared primitives (Button, Card, Badge, ...)
│   ├── lib/                    # Image URLs, GSAP setup, observers, route meta, utils
│   ├── pages/                  # Route-level pages (home, products, cart, checkout, ...)
│   ├── store/                  # Zustand stores: auth, cart, wishlist
│   ├── styles/                 # Home page theme stylesheet
│   ├── App.jsx                 # Routes and app layout
│   ├── main.jsx                # Entry point
│   └── index.css               # Global Tailwind styles
├── index.html
├── netlify.toml                # SPA redirect rule
├── package.json
└── vite.config.js
```

---

## How It Works

### Routing

```
/                              → Home
/about                         → About
/productlist/:urlCategory?     → Product listing
/products/:id                  → Product details
/bundles                       → Bundle listing
/bundles/:id                   → Bundle details
/cart                          → Shopping cart
/checkout                      → Checkout
/orders-tracking               → Order history
/orders/:id                    → Order detail
/signin                        → Sign in
/signup                        → Sign up
/profile                       → Profile
/wishlist                      → Wishlist
/stores                        → Store listing
/stores/:slug                  → Store detail
/search                        → Redirects to /productlist/all
```

### Data Fetching

- **TanStack Query** handles caching, background refetching and mutations
- **Axios** is the HTTP client, with interceptors that attach the auth token
- **`useApiQuery`** wraps TanStack Query for consistent error handling

### Authentication Flow

1. **Sign in or sign up**: the user submits credentials and the server returns a JWT
2. **Token storage**: the token is kept in the auth store
3. **API requests**: the Axios interceptor adds `Authorization: Bearer <token>`
4. **Protected routes**: components check `isAuthenticated` and redirect to `/signin` when needed

### Checkout Flow

1. **Browse**: the user views products at `/productlist/all`
2. **Cart**: items are kept in the cart store and synced to the server
3. **Checkout**: the user enters a shipping address and the order is created on the server
4. **Payment**: a Stripe payment intent is created and the user completes payment
5. **Confirmation**: the order is confirmed and the user is sent to order tracking

---

## Pages & Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Hero, featured collection, store spotlight, partners |
| `/about` | About | About page |
| `/productlist/:urlCategory?` | Products | Product listing with filters |
| `/products/:id` | ProductDetails | Single product page |
| `/bundles` | Bundles | Bundle listing |
| `/bundles/:id` | BundleDetails | Single bundle page |
| `/cart` | Cart | Shopping cart |
| `/checkout` | Checkout | Multi-step checkout |
| `/orders-tracking` | Orders | Order history |
| `/orders/:id` | OrderDetail | Single order detail |
| `/signin` | LoginPage | Sign in |
| `/signup` | RegisterPage | Sign up |
| `/profile` | Profile | User profile |
| `/wishlist` | Wishlist | Saved products |
| `/stores` | RetailerStores | Store listing |
| `/stores/:slug` | StoreDetail | Single store page |

---

## State Management

| Store | Purpose | Persistence |
|-------|---------|-------------|
| **authStore** | User authentication, token, profile | Zustand persist |
| **cartStore** | Cart items, quantities, totals | Local storage and server sync |
| **wishlistStore** | Wishlist items and status | Fetched from the server after sign-in |

---

## Contributing

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)](CONTRIBUTING.md)
[![Issues Welcome](https://img.shields.io/badge/Issues-welcome-blue?style=flat-square)](CONTRIBUTING.md#reporting-issues)

Contributions are welcome. Read the **[Contributing Guide](CONTRIBUTING.md)** for the workflow, code rules and pull request checklist.

> [!TIP]
> Open an issue first for anything bigger than a small fix, so we can agree on the approach before you start.

---

## License

This project is licensed under the **MIT License**. You can use, copy, modify, merge, publish, distribute, sublicense and sell it, for any purpose, including commercial use. See [LICENSE](LICENSE) for the full text.

---

## Author

**[Bazil Suhail](https://github.com/BazilSuhail/)** — [github.com/BazilSuhail](https://github.com/BazilSuhail/)

---

## Mermaid Diagrams

Jump back to the top: [Back to top](#diobral-marketplace)

### System Architecture

```mermaid
graph TB
    subgraph "Client Layer"
        WEB[DiObral Marketplace SPA]
    end

    subgraph "State Management"
        ZUSTAND[Zustand Stores]
        QUERY[TanStack Query Cache]
    end

    subgraph "UI Layer"
        ROUTER[React Router]
        COMP[Components]
        MOTION[Motion and GSAP]
        LENIS[Lenis Scroll]
    end

    subgraph "API Layer"
        AXIOS[Axios Client]
        ADAPTER[useApiQuery Hook]
        STRIPE[Stripe Elements]
    end

    subgraph "External Services"
        SERVER[DiObral Server]
        STRIPE_API[Stripe API]
    end

    WEB --> ROUTER
    ROUTER --> COMP
    COMP --> ZUSTAND
    COMP --> QUERY
    COMP --> MOTION
    COMP --> LENIS
    COMP --> AXIOS
    AXIOS --> ADAPTER
    ADAPTER --> QUERY
    AXIOS --> SERVER
    STRIPE --> STRIPE_API

    style WEB fill:#61DAFB,color:#fff
    style SERVER fill:#339933,color:#fff
    style STRIPE_API fill:#635BFF,color:#fff
```

### Request Lifecycle

```mermaid
sequenceDiagram
    participant U as User
    participant C as Component
    participant Q as TanStack Query
    participant A as Axios Client
    participant I as Interceptor
    participant S as DiObral Server

    U->>C: Trigger action (e.g., add to cart)
    C->>Q: useApiQuery / mutate
    Q->>A: HTTP request
    A->>I: Attach Authorization header
    I->>S: Authenticated request
    S-->>I: JSON response
    I-->>A: Return data
    A-->>Q: Cache update
    Q-->>C: Re-render with data
    C-->>U: UI updated
```

### Data Flow — Checkout

```mermaid
flowchart LR
    A[Browse Products] --> B[Add to Cart]
    B --> C[View Cart]
    C --> D[Proceed to Checkout]
    D --> E[Enter Shipping Address]
    E --> F[Create Order]
    F --> G[Stripe Payment Intent]
    G --> H[Complete Payment]
    H --> I[Order Confirmed]
    I --> J[Track Order]

    style A fill:#e1f5fe
    style I fill:#e8f5e9
    style J fill:#fff3e0
```

### Component Hierarchy

```mermaid
graph TD
    APP[App.jsx] --> ROUTER[React Router]
    ROUTER --> LAYOUT[AppLayout]
    LAYOUT --> NAVBAR[Navbar]
    LAYOUT --> PAGES[Pages]
    LAYOUT --> FOOTER[Footer]
    LAYOUT --> ASSISTANT[AssistantDock]

    PAGES --> HOME[Home]
    PAGES --> PRODUCTS[Products]
    PAGES --> PRODUCT_DETAIL[ProductDetails]
    PAGES --> CART[Cart]
    PAGES --> CHECKOUT[Checkout]
    PAGES --> ORDERS[Orders]
    PAGES --> WISHLIST[Wishlist]
    PAGES --> STORES[RetailerStores]
    PAGES --> STORE_DETAIL[StoreDetail]
    PAGES --> AUTH[Login/Register]
    PAGES --> PROFILE[Profile]

    HOME --> HERO[Hero]
    HOME --> MARKET[Market]
    HOME --> STUDIO[Studio]
    HOME --> JOURNEY[Journey]
    HOME --> GALLERY[Gallery]
    HOME --> MEMBERSHIP[Membership]

    PRODUCT_DETAIL --> IMAGE_GALLERY[Image Gallery]
    PRODUCT_DETAIL --> REVIEWS[ReviewSection]
    PRODUCT_DETAIL --> RELATED[Related Products]

    style APP fill:#61DAFB,color:#fff
    style PAGES fill:#4ea94b,color:#fff
    style HOME fill:#635BFF,color:#fff
```

---

<p align="center">
  Built with <span style="color:#61DAFB">React</span> by the DiObral Team
</p>
