# NexShop – E-Commerce Web Application

## Overview

NexShop is a web-based e-commerce application developed using React and JavaScript. It provides users with an interactive shopping interface for browsing products, exploring categories, searching for items, viewing product details, and managing a shopping cart.

The application integrates with the Fake Store API to retrieve product information dynamically.

## Features

- **Product Catalogue:** Browse products retrieved from the Fake Store API.
- **Category Filtering:** Filter products by jewellery, men's clothing, women's clothing, and electronics.
- **Product Search:** Search for products by title.
- **Price Sorting:** Sort products from lowest to highest price or vice versa.
- **Product Details:** View additional product information in a modal.
- **Shopping Cart:** Add products and manage quantities.
- **Cart Management:** Increase or decrease product quantities and remove items.
- **Cart Summary:** Automatically calculate the total cost of items in the cart.

## Technologies Used

- React 19
- JavaScript (ES Modules)
- Vite 8
- HTML5
- CSS3
- Fake Store API

## Project Structure

```text
nexshop/
├── public/
├── src/
│   ├── assets/
│   │   └── App.css
│   ├── components/
│   │   ├── App.jsx
│   │   ├── cart.jsx
│   │   ├── Header.jsx
│   │   ├── Navigation.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductList.jsx
│   │   └── SearchBar.jsx
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

2. Navigate into the project directory:

```bash
cd nexshop
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server. |
| `npm run build` | Builds the application for production. |
| `npm run lint` | Checks the code for linting issues. |
| `npm run preview` | Previews the production build locally. |

## API Integration

NexShop uses the [Fake Store API](https://fakestoreapi.com/) to retrieve product information.

- `/products` – Retrieves all products.
- `/products/category/{category}` – Retrieves products belonging to a selected category.

An active internet connection is required to retrieve product data.

## Current Limitations

- Shopping cart information is maintained in application state and is not persisted after a page refresh.
- Checkout functionality and payment processing have not been implemented.
- Product availability depends on the external Fake Store API.

## Developer

**Developer:** Tehillah Shawa

## Project Status

The application currently supports product browsing, filtering, searching, sorting, product details, and shopping cart management. Production build and ESLint checks have passed.