
# Full-Stack Product & Order Management Application

A full-stack application built with React, TypeScript, Node.js, Express, and SQLite for managing products and customer orders.

## Features

- **Product Management**: View, create, and manage products with stock levels
- **Order Management**: Create orders with multiple products and view order details
- **Stock Management**: Automatic stock updates when orders are created
- **Modern UI**: Clean, responsive interface with loading and error states
- **Type Safety**: Full TypeScript support across frontend and backend

## Tech Stack

### Frontend
- React 18 with TypeScript
- React Query for data fetching and caching
- React Router for navigation
- Axios for API calls
- Modern CSS styling

### Backend
- Node.js with Express and TypeScript
- SQLite with better-sqlite3 for database
- Transactional order creation with stock validation
- RESTful API design

## Getting Started

### Prerequisites
- Node.js 
- npm or 

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd optimum-output-ass
   ```

2. **Install Backend Dependencies**
   ```bash
   cd Backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../Frontend
   npm install
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd Backend
   npm run seed  
   npm run dev   
   ```
   The backend will run on `http://localhost:4000`

2. **Start the Frontend Development Server**
   ```bash
   cd Frontend
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`

3. **Access the Application**
   Open your browser and navigate to `http://localhost:5173`

## Usage

### Products Page
- View all products with their current stock levels
- Add new products with name, price, and initial stock
- Products are displayed in a clean table format

### Create Order Page
- Select products from a dropdown 
- Add multiple products to an order
- Specify quantities for each product
- Stock levels are automatically validated and updated

### Orders Page
- View all created orders
- Click on any order to see detailed information
- Orders show creation date and total amount

### Order Details Page
- View complete order information
- See all products, quantities, and prices
- View total order amount

## API Endpoints

### Products
- `GET /products` - Get all products
- `POST /products` - Create a new product

### Orders
- `GET /orders` - Get all orders
- `POST /orders` - Create a new order
- `GET /orders/:id` - Get order details by ID

## Database Schema

### Products Table
- `id` (INTEGER PRIMARY KEY)
- `name` (TEXT NOT NULL)
- `price` (REAL NOT NULL)
- `stock` (INTEGER NOT NULL DEFAULT 0)

### Orders Table
- `id` (INTEGER PRIMARY KEY)
- `created_at` (DATETIME DEFAULT CURRENT_TIMESTAMP)

### Order Items Table
- `id` (INTEGER PRIMARY KEY)
- `order_id` (INTEGER NOT NULL)
- `product_id` (INTEGER NOT NULL)
- `quantity` (INTEGER NOT NULL)
- `price_at_purchase` (REAL NOT NULL)

## Key Features

### Stock Management
- Orders automatically validate stock availability
- Stock levels are updated atomically when orders are created
- Out-of-stock products are clearly indicated in the UI

### Error Handling
- Comprehensive error handling on both frontend and backend
- User-friendly error messages
- Loading states for better UX

### Type Safety
- Full TypeScript implementation
- Shared type definitions between frontend and backend
- Compile-time error checking

## Development

### Project Structure
```
├── Backend/
│   ├── src/
│   │   ├── config/     # Database configuration
│   │   ├── controllers/ # API controllers
│   │   ├── models/     # Database models
│   │   ├── routes/     # API routes
│   │   ├── types/      # TypeScript types
│   │   └── utils/      # Utility functions
│   └── package.json
├── Frontend/
│   ├── src/
│   │   ├── api/        # API client functions
│   │   ├── components/ # React components
│   │   ├── hooks/      # Custom React hooks
│   │   ├── pages/      # Page components
│   │   ├── types/      # TypeScript types
│   │   └── utils/      # Utility functions
│   └── package.json
└── README.md
```

### Adding New Features
1. Define types in the appropriate `types/` directory
2. Create API endpoints in the backend
3. Add frontend API functions
4. Create React components and hooks
5. Update routing as needed



