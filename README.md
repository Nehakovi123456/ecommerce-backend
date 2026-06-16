# E-commerce Backend API

A modular, robust, and clean e-commerce backend built with Express.js and Mongoose/MongoDB.

## Project Architecture & Directory Layout

The project follows a modular architecture that cleanly separates database interactions, business logic, routing, and controller layers:

```
ecommerce-backend/
├── config/
│   └── db.js            # MongoDB connection configuration
├── models/
│   ├── User.js          # User schema
│   ├── Product.js       # Product schema
│   └── Order.js         # Order schema
├── services/
│   ├── userService.js   # DB operations & core logic for Users
│   ├── productService.js# DB operations & core logic for Products
│   └── orderService.js  # Validation, stock reduction, & Order creation
├── handlers/
│   ├── userHandler.js   # HTTP controllers for Users
│   ├── productHandler.js# HTTP controllers for Products
│   └── orderHandler.js  # HTTP controllers for Orders
├── routes/
│   ├── userRoutes.js    # Router mapping for Users
│   ├── productRoutes.js # Router mapping for Products
│   └── orderRoutes.js   # Router mapping for Orders
├── .env                 # Environment configuration (ignored in git)
├── .gitignore           # File/folder exclusion patterns
├── app.js               # Main Express configuration & middleware
├── server.js            # App entry point (connects DB & boots server)
├── verify.js            # Integration test runner for Services
└── verify_api.js        # Integration test runner for HTTP/API routes
```

## API Endpoints

### Health Check
- `GET /health` -> Basic health status response.

### Users CRUD
- `POST /api/users` - Create a new user.
- `GET /api/users` - Retrieve all users.
- `GET /api/users/:id` - Retrieve a user by ID.
- `PUT /api/users/:id` - Update a user by ID.
- `DELETE /api/users/:id` - Delete a user by ID.

### Products CRUD
- `POST /api/products` - Create a new product.
- `GET /api/products` - Retrieve all products.
- `GET /api/products/:id` - Retrieve a product by ID.
- `PUT /api/products/:id` - Update product details (e.g. stock, price).
- `DELETE /api/products/:id` - Delete a product.

### Orders
- `POST /api/orders` - Place an order. Checks if the user and product exist, verifies stock level, reduces stock, and calculates total price.
  - Body: `{ "userId": "user_id_here", "productId": "product_id_here", "quantity": 2 }`
- `GET /api/orders` - Retrieve all orders with populated user and product details.
- `GET /api/orders/:id` - Retrieve an order by ID with details.

## Setup & Running

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Database Configuration**:
   Create a `.env` file in the root directory (or edit the existing one) with your MongoDB connection string:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/ecommerce_db
   ```

3. **Run Dev Server**:
   ```bash
   npm run dev
   ```

4. **Run Production Server**:
   ```bash
   npm start
   ```

## Running Verification Tests

To verify that the database logic works (users, products, orders creation, and stock updates):
```bash
node verify.js
```

To verify the Express routers and HTTP endpoints:
```bash
node verify_api.js
```
