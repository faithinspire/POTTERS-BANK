# Millennium Potter Bank API

Backend API for Millennium Potter Bank, a microfinance management system.

## Features

- User authentication and authorization with JWT
- Role-based access control (Admin, Sub-Admin, Agent)
- Branch management
- Customer management with ID verification
- Loan management with approval workflow
- Payment tracking and receipt generation
- Analytics and reporting

## Tech Stack

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Express Validator

## Installation

```bash
# Clone the repository (if using Git)
# git clone <repository-url>

# Install dependencies
npm install

# Set up environment variables
# Create a config/.env file with the following variables:
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=30d

# Run in development mode
npm run dev

# Run in production mode
npm start
```

## API Endpoints

### Authentication

```
POST /api/auth/register - Register a new user
POST /api/auth/login - Login user
GET /api/auth/me - Get current user
POST /api/auth/logout - Logout user
```

### Users

```
GET /api/users - Get all users (Admin, Sub-Admin)
GET /api/users/:id - Get single user
PUT /api/users/:id - Update user
DELETE /api/users/:id - Delete user (Admin only)
```

### Branches

```
GET /api/branches - Get all branches
GET /api/branches/:id - Get single branch
POST /api/branches - Create new branch (Admin only)
PUT /api/branches/:id - Update branch (Admin only)
DELETE /api/branches/:id - Delete branch (Admin only)
GET /api/branches/:id/analytics - Get branch analytics
```

### Customers

```
GET /api/customers - Get all customers
GET /api/customers/:id - Get single customer
POST /api/customers - Create new customer
PUT /api/customers/:id - Update customer
DELETE /api/customers/:id - Delete customer
PUT /api/customers/:id/verify - Verify customer ID
```

### Loans

```
GET /api/loans - Get all loans
GET /api/loans/:id - Get single loan
POST /api/loans - Create new loan
PUT /api/loans/:id - Update loan
PUT /api/loans/:id/approve - Approve or reject loan
```

### Payments

```
GET /api/payments - Get all payments
GET /api/payments/:id - Get single payment
POST /api/payments - Create new payment
GET /api/loans/:loanId/payments - Get payments for a loan
GET /api/payments/summary - Get payment summary
```

## Role-Based Access Control

- **Admin**: Full access to all resources
- **Sub-Admin**: Access to branch-specific resources
- **Agent**: Limited access to customer, loan, and payment resources

## Data Models

### User
- name
- email
- password
- role (admin, sub-admin, agent)
- branch (reference to Branch)
- phone

### Branch
- name
- location
- address
- phone
- manager (reference to User)
- isActive

### Customer
- firstName
- lastName
- gender
- dateOfBirth
- email
- phone
- address
- branch (reference to Branch)
- idType
- idNumber
- idImage
- photo
- guarantor (name, relationship, phone, address, idType, idNumber, idImage)
- isVerified

### Loan
- customer (reference to Customer)
- branch (reference to Branch)
- amount
- interestRate
- duration
- repaymentFrequency
- startDate
- endDate
- status (pending, approved, rejected, active, completed, defaulted)
- purpose
- approvedBy (reference to User)
- approvedAt
- rejectionReason

### Payment
- loan (reference to Loan)
- customer (reference to Customer)
- branch (reference to Branch)
- amount
- paymentDate
- collector (reference to User)
- paymentMethod
- receiptNumber
- notes

## License

This project is proprietary and confidential. Unauthorized copying, distribution, or use is strictly prohibited.

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.