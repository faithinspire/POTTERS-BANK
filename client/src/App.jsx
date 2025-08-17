import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Branches from './pages/Branches';
import Users from './pages/Users';
import Customers from './pages/Customers';
import Loans from './pages/Loans';
import Payments from './pages/Payments';
import Reports from './pages/Reports';
import NotFound from './pages/NotFound';

// Components
import Layout from './components/common/Layout';
import ProtectedRoute from './components/common/ProtectedRoute';

// Redux
import { loadUser } from './redux/slices/authSlice';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f5f5f5',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 500,
    },
  },
});

function App() {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(loadUser());
  }, [dispatch]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes>
        <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />} />
        <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/dashboard" />} />
        
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/branches/*"
            element={
              <ProtectedRoute roles={['admin', 'sub-admin']}>
                <Branches />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/users/*"
            element={
              <ProtectedRoute roles={['admin', 'sub-admin']}>
                <Users />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/customers/*"
            element={
              <ProtectedRoute>
                <Customers />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/loans/*"
            element={
              <ProtectedRoute>
                <Loans />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/payments/*"
            element={
              <ProtectedRoute>
                <Payments />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/reports/*"
            element={
              <ProtectedRoute roles={['admin', 'sub-admin']}>
                <Reports />
              </ProtectedRoute>
            }
          />
        </Route>
        
        <Route path="*" element={<NotFound />} />
      </Routes>
    </ThemeProvider>
  );
}

export default App;