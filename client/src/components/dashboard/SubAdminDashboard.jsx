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
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import PaymentsIcon from '@mui/icons-material/Payments';

const SubAdminDashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { users } = useSelector((state) => state.users);
  const { customers } = useSelector((state) => state.customers);
  const { loans } = useSelector((state) => state.loans);
  const { payments } = useSelector((state) => state.payments);

  // Filter data based on branch
  const branchUsers = users?.filter(u => u.branch === user?.branch) || [];
  const branchCustomers = customers?.filter(c => c.branch === user?.branch) || [];
  const branchLoans = loans?.filter(l => l.branch === user?.branch) || [];
  const branchPayments = payments?.filter(p => p.branch === user?.branch) || [];

  // Placeholder data for demonstration
  const stats = {
    totalUsers: branchUsers.length || 8,
    totalCustomers: branchCustomers.length || 65,
    totalLoans: branchLoans.length || 45,
    activeLoans: branchLoans.filter(loan => loan?.status === 'active')?.length || 35,
    totalPayments: branchPayments.length || 180,
    totalAmount: branchPayments.reduce((sum, payment) => sum + payment?.amount, 0) || 650000,
  };

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Summary Cards */}
        <Grid item xs={12} sm={6} md={4}>
          <Card className="dashboard-card">
            <CardContent>
              <PeopleIcon color="secondary" className="dashboard-icon" />
              <Typography variant="h5" component="div">
                {stats.totalUsers}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Branch Staff
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <Card className="dashboard-card">
            <CardContent>
              <PeopleIcon color="success" className="dashboard-icon" />
              <Typography variant="h5" component="div">
                {stats.totalCustomers}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Branch Customers
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <Card className="dashboard-card">
            <CardContent>
              <MonetizationOnIcon color="warning" className="dashboard-icon" />
              <Typography variant="h5" component="div">
                {stats.totalLoans}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Branch Loans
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
                    {branchLoans?.filter(loan => loan?.status === 'pending')?.length || 5}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">
                    Completed Loans
                  </Typography>
                  <Typography variant="h6">
                    {branchLoans?.filter(loan => loan?.status === 'completed')?.length || 8}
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
                    {branchPayments?.filter(payment => {
                      const today = new Date();
                      const paymentDate = new Date(payment?.paymentDate);
                      return (
                        paymentDate.getDate() === today.getDate() &&
                        paymentDate.getMonth() === today.getMonth() &&
                        paymentDate.getFullYear() === today.getFullYear()
                      );
                    })?.length || 3}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">
                    Today's Amount
                  </Typography>
                  <Typography variant="h6">
                    ₦{(branchPayments?.filter(payment => {
                      const today = new Date();
                      const paymentDate = new Date(payment?.paymentDate);
                      return (
                        paymentDate.getDate() === today.getDate() &&
                        paymentDate.getMonth() === today.getMonth() &&
                        paymentDate.getFullYear() === today.getFullYear()
                      );
                    })?.reduce((sum, payment) => sum + payment?.amount, 0) || 15000).toLocaleString()}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Activities */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recent Activities
              </Typography>
              <Divider sx={{ mb: 2 }} />

              {/* Placeholder for recent activities */}
              <Box sx={{ mb: 1 }}>
                <Typography variant="body2" gutterBottom>
                  <strong>Today</strong>
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">New customer registered</Typography>
                  <Typography variant="body2" color="text.secondary">09:45 AM</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Loan #L1234 approved</Typography>
                  <Typography variant="body2" color="text.secondary">11:20 AM</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Payment received for Loan #L1122</Typography>
                  <Typography variant="body2" color="text.secondary">02:15 PM</Typography>
                </Box>
              </Box>

              <Box>
                <Typography variant="body2" gutterBottom>
                  <strong>Yesterday</strong>
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">New loan application submitted</Typography>
                  <Typography variant="body2" color="text.secondary">10:30 AM</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Customer ID verified</Typography>
                  <Typography variant="body2" color="text.secondary">01:45 PM</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default SubAdminDashboard;