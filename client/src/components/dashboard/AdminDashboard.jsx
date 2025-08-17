import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Divider,
} from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import BusinessIcon from '@mui/icons-material/Business';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import PaymentsIcon from '@mui/icons-material/Payments';
import BarChartIcon from '@mui/icons-material/BarChart';

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { branches } = useSelector((state) => state.branches);
  const { users } = useSelector((state) => state.users);
  const { customers } = useSelector((state) => state.customers);
  const { loans } = useSelector((state) => state.loans);
  const { payments } = useSelector((state) => state.payments);

  // Placeholder data for demonstration
  const stats = {
    totalBranches: branches?.length || 2,
    totalUsers: users?.length || 15,
    totalCustomers: customers?.length || 120,
    totalLoans: loans?.length || 85,
    activeLoans: loans?.filter(loan => loan?.status === 'active')?.length || 65,
    totalPayments: payments?.length || 320,
    totalAmount: payments?.reduce((sum, payment) => sum + payment?.amount, 0) || 1250000,
  };

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Summary Cards */}
        <Grid item xs={12} sm={6} md={3}>
          <Card className="dashboard-card">
            <CardContent>
              <BusinessIcon color="primary" className="dashboard-icon" />
              <Typography variant="h5" component="div">
                {stats.totalBranches}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total Branches
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card className="dashboard-card">
            <CardContent>
              <PeopleIcon color="secondary" className="dashboard-icon" />
              <Typography variant="h5" component="div">
                {stats.totalUsers}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total Staff
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card className="dashboard-card">
            <CardContent>
              <PeopleIcon color="success" className="dashboard-icon" />
              <Typography variant="h5" component="div">
                {stats.totalCustomers}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total Customers
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card className="dashboard-card">
            <CardContent>
              <MonetizationOnIcon color="warning" className="dashboard-icon" />
              <Typography variant="h5" component="div">
                {stats.totalLoans}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total Loans
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Loan Summary */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6">Loan Summary</Typography>
                <Button component={Link} to="/loans" size="small">
                  View All
                </Button>
              </Box>
              <Divider sx={{ mb: 2 }} />

              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">
                    Active Loans
                  </Typography>
                  <Typography variant="h6">{stats.activeLoans}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">
                    Total Loans
                  </Typography>
                  <Typography variant="h6">{stats.totalLoans}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">
                    Pending Approval
                  </Typography>
                  <Typography variant="h6">
                    {loans?.filter(loan => loan?.status === 'pending')?.length || 10}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">
                    Completed Loans
                  </Typography>
                  <Typography variant="h6">
                    {loans?.filter(loan => loan?.status === 'completed')?.length || 15}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Payment Summary */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6">Payment Summary</Typography>
                <Button component={Link} to="/payments" size="small">
                  View All
                </Button>
              </Box>
              <Divider sx={{ mb: 2 }} />

              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">
                    Total Payments
                  </Typography>
                  <Typography variant="h6">{stats.totalPayments}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">
                    Total Amount
                  </Typography>
                  <Typography variant="h6">
                    ₦{stats.totalAmount.toLocaleString()}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">
                    Today's Payments
                  </Typography>
                  <Typography variant="h6">
                    {payments?.filter(payment => {
                      const today = new Date();
                      const paymentDate = new Date(payment?.paymentDate);
                      return (
                        paymentDate.getDate() === today.getDate() &&
                        paymentDate.getMonth() === today.getMonth() &&
                        paymentDate.getFullYear() === today.getFullYear()
                      );
                    })?.length || 5}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">
                    Today's Amount
                  </Typography>
                  <Typography variant="h6">
                    ₦{(payments?.filter(payment => {
                      const today = new Date();
                      const paymentDate = new Date(payment?.paymentDate);
                      return (
                        paymentDate.getDate() === today.getDate() &&
                        paymentDate.getMonth() === today.getMonth() &&
                        paymentDate.getFullYear() === today.getFullYear()
                      );
                    })?.reduce((sum, payment) => sum + payment?.amount, 0) || 25000).toLocaleString()}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Branch Performance */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6">Branch Performance</Typography>
                <Button component={Link} to="/reports" size="small">
                  View Reports
                </Button>
              </Box>
              <Divider sx={{ mb: 2 }} />

              <Grid container spacing={2}>
                {/* Placeholder for branch performance data */}
                <Grid item xs={12} md={6}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Igando Branch
                  </Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2">Customers:</Typography>
                    <Typography variant="body2">65</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2">Active Loans:</Typography>
                    <Typography variant="body2">35</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2">Total Payments:</Typography>
                    <Typography variant="body2">₦650,000</Typography>
                  </Box>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Abule-Egba Branch
                  </Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2">Customers:</Typography>
                    <Typography variant="body2">55</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2">Active Loans:</Typography>
                    <Typography variant="body2">30</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2">Total Payments:</Typography>
                    <Typography variant="body2">₦600,000</Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminDashboard;