import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import branchReducer from './slices/branchSlice';
import userReducer from './slices/userSlice';
import customerReducer from './slices/customerSlice';
import loanReducer from './slices/loanSlice';
import paymentReducer from './slices/paymentSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    branches: branchReducer,
    users: userReducer,
    customers: customerReducer,
    loans: loanReducer,
    payments: paymentReducer,
  },
});

export default store;