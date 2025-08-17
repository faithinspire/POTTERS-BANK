import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Box, Grid, Typography, Paper, CircularProgress } from '@mui/material';
import AdminDashboard from '../components/dashboard/AdminDashboard';
import SubAdminDashboard from '../components/dashboard/SubAdminDashboard';
import AgentDashboard from '../components/dashboard/AgentDashboard';

const Dashboard = () => {
  const { user, loading } = useSelector((state) => state.auth);

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '80vh',
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box className="dashboard-container">
      <Paper elevation={0} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          Welcome, {user?.name}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </Typography>
      </Paper>

      {user?.role === 'admin' && <AdminDashboard />}
      {user?.role === 'sub-admin' && <SubAdminDashboard />}
      {user?.role === 'agent' && <AgentDashboard />}
    </Box>
  );
};

export default Dashboard;