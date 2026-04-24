# 🛒 Cartify - E-Commerce Microservices Platform

A robust, highly scalable, and modular e-commerce platform built using a microservices architecture. This project leverages Node.js, Express, MongoDB, and a React frontend, orchestrated through an API Gateway to handle complete e-commerce operations including user management, product cataloging, order processing, payments, and real-time notifications.

---

## 🏗️ Architecture Overview

The application is divided into distinct, loosely coupled microservices that communicate with each other and the frontend via RESTful APIs and an API Gateway.

- **Frontend:** React application providing a responsive and dynamic user interface.
- **API Gateway:** Acts as the single entry point for the frontend, routing requests to appropriate backend services.
- **Microservices:** Independent Node.js services managing specific business domains.
- **Database:** MongoDB instances for data persistence (each service manages its own database logically).

## 🚀 Technologies Used

**Frontend**
- React.js
- Axios for API requests
- HTML5 / CSS3 / Modern UI Libraries

**Backend Microservices**
- Node.js & Express.js
- MongoDB (Mongoose ORM)
- JWT (JSON Web Tokens) for Authentication
- Stripe (for Payment Processing)

**Architecture & Tools**
- API Gateway pattern
- RESTful APIs
- CORS & Helmet for security

---

## 📦 Microservices Structure

| Service | Description |
| :--- | :--- |
| **API Gateway** | Entry point routing client requests to correct internal services. |
| **User Service** | Handles user authentication, registration, login, and profiles. |
| **Product Service** | Manages the product catalog, inventory, categories, and image handling. |
| **Order Service** | Processes orders, manages the shopping cart, and tracks order history. |
| **Payment Service** | Integrates with Stripe to handle secure transactions and payments. |
| **Notification Service** | Sends real-time notifications and alerts for order updates and statuses. |

---

## ✨ Key Features

- **Authentication & Authorization:** Secure user login and registration using JWT.
- **Product Management:** Browse products, view details, and manage inventory seamlessly.
- **Shopping Cart & Checkout:** Intuitive cart management and order creation flow.
- **Secure Payments:** Integrated payment processing ensuring safe transactions via Stripe.
- **Real-time Notifications:** Automated updates for order confirmations and status changes.
- **Scalability:** Microservices architecture allows independent scaling of individual services based on traffic load.

---

## 🛠️ Installation & Setup

### Prerequisites

Ensure you have the following installed on your machine:
- Node.js (v16 or higher recommended)
- MongoDB (running locally or a MongoDB Atlas URI)
- Git

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd ecommerce
```

### 2. Install Dependencies

You will need to install dependencies for the frontend, API gateway, and each individual microservice.

```bash
# Install root dependencies (if any)
npm install

# Install dependencies for each service
cd frontend && npm install && cd ..
cd api-gateway && npm install && cd ..
cd user-service && npm install && cd ..
cd product-service && npm install && cd ..
cd order-service && npm install && cd ..
cd payment-service && npm install && cd ..
cd notification-service && npm install && cd ..
```

### 3. Environment Variables

Create a `.env` file in each microservice directory (and the frontend) with the necessary configuration. 

**Example `.env` for User Service:**
```env
PORT=5001
MONGO_URI=mongodb://localhost:27017/user_db
JWT_SECRET=your_jwt_secret_key
```

**Example `.env` for Payment Service:**
```env
PORT=5004
MONGO_URI=mongodb://localhost:27017/payment_db
STRIPE_SECRET_KEY=your_stripe_secret_key
```

### 4. Running the Application

You can start each service individually. Open multiple terminal windows/tabs and run the following in their respective directories:

```bash
# Start Backend Services
cd api-gateway && npm run dev
cd user-service && npm run dev
cd product-service && npm run dev
cd order-service && npm run dev
cd payment-service && npm run dev
cd notification-service && npm run dev

# Start Frontend
cd frontend && npm start
```

*Tip: Check the root `package.json` for a single command to run all services simultaneously using a tool like `concurrently` (e.g., `npm run dev`).*

---

## 🛣️ API Endpoints Summary

*(Note: All requests from the frontend should be routed through the API Gateway)*

- **Users:** `/api/users/register`, `/api/users/login`, `/api/users/profile`
- **Products:** `/api/products`, `/api/products/:id`
- **Orders:** `/api/orders`, `/api/orders/:id`
- **Payments:** `/api/payments/charge`
- **Notifications:** `/api/notifications/send`

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository.
2. Create a new branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

## 📜 License

This project is licensed under the MIT License.
