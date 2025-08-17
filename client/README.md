# Millennium Potter Bank Frontend

Frontend application for Millennium Potter Bank, a microfinance management system.

## Features

- User authentication and authorization
- Role-based dashboards (Admin, Sub-Admin, Agent)
- Branch management interface
- Customer management with ID verification
- Loan application and management
- Payment collection and receipt generation
- Analytics and reporting dashboards
- Responsive design for mobile devices

## Tech Stack

- React.js
- React Router for navigation
- Redux Toolkit for state management
- Axios for API requests
- Material-UI for component library
- Chart.js for data visualization
- React Hook Form for form validation

## Project Structure

```
/client
  /public
    /assets
      /images
  /src
    /api
      - auth.js
      - users.js
      - branches.js
      - customers.js
      - loans.js
      - payments.js
    /components
      /common
        - Navbar.jsx
        - Sidebar.jsx
        - Footer.jsx
        - Loader.jsx
        - Alert.jsx
      /auth
        - LoginForm.jsx
        - RegisterForm.jsx
        - ForgotPasswordForm.jsx
      /dashboard
        - AdminDashboard.jsx
        - SubAdminDashboard.jsx
        - AgentDashboard.jsx
      /branches
        - BranchList.jsx
        - BranchForm.jsx
        - BranchDetails.jsx
      /users
        - UserList.jsx
        - UserForm.jsx
        - UserDetails.jsx
      /customers
        - CustomerList.jsx
        - CustomerForm.jsx
        - CustomerDetails.jsx
        - IdVerification.jsx
      /loans
        - LoanList.jsx
        - LoanForm.jsx
        - LoanDetails.jsx
        - LoanApproval.jsx
      /payments
        - PaymentList.jsx
        - PaymentForm.jsx
        - PaymentReceipt.jsx
      /reports
        - BranchAnalytics.jsx
        - LoanAnalytics.jsx
        - PaymentAnalytics.jsx
    /context
      - AuthContext.jsx
    /hooks
      - useAuth.js
      - useFetch.js
    /pages
      - Login.jsx
      - Register.jsx
      - Dashboard.jsx
      - Branches.jsx
      - Users.jsx
      - Customers.jsx
      - Loans.jsx
      - Payments.jsx
      - Reports.jsx
      - NotFound.jsx
    /redux
      /slices
        - authSlice.js
        - branchSlice.js
        - userSlice.js
        - customerSlice.js
        - loanSlice.js
        - paymentSlice.js
      - store.js
    /utils
      - axios.js
      - formatters.js
      - validators.js
    - App.jsx
    - main.jsx
    - routes.jsx
  - .env
  - package.json
  - vite.config.js
```

## Installation

```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Set up environment variables
# Create a .env file with the following variables:
VITE_API_URL=http://localhost:5000/api

# Run in development mode
npm run dev

# Build for production
npm run build
```

## Role-Based Access

### Admin
- Full access to all features
- Manage branches and users
- View all analytics and reports
- Approve/reject loans

### Sub-Admin
- Manage branch-specific users
- View branch-specific analytics
- Approve/reject loans for their branch

### Agent
- Manage customers
- Create and manage loans
- Collect payments

## Deployment

The frontend application can be deployed to Netlify, Vercel, or any other static site hosting service.

```bash
# Build the application
npm run build

# Deploy to Netlify (if Netlify CLI is installed)
npm run build && netlify deploy --prod
```

## License

This project is proprietary and confidential. Unauthorized copying, distribution, or use is strictly prohibited.