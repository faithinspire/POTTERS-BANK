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
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import PaymentsIcon from '@mui/icons-material/Payments';

const AgentDashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { customers } = useSelector((state) => state.customers);
  const { loans } = useSelector((state) => state.loans);
  const { payments } = useSelector((state) => state.payments);

  // Filter data for current agent
  const agentCustomers = customers?.filter(c => c.branch === user?.branch) || [];
  const agentLoans = loans?.filter(l => l.creator === user?._id) || [];
  const agentPayments = payments?.filter(p => p.collector === user?._id) || [];

  // Placeholder data for demonstration
  const stats = {
    totalCustomers: agentCustomers.length || 25,
    totalLoans: agentLoans.length || 15,
    activeLoans: agentLoans.filter(loan => loan?.status === 'active')?.length || 10,
    totalPayments: agentPayments.length || 45,
    totalAmount: agentPayments.reduce((sum, payment) => sum + payment?.amount, 0) || 180000,
  };

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Summary Cards */}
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
                My Loans
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <Card className="dashboard-card">
            <CardContent>
              <PaymentsIcon color="info" className="dashboard-icon" />
              <Typography variant="h5" component="div">
                {stats.totalPayments}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                My Collections
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* My Loans */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6">My Loans</Typography>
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
                    {agentLoans?.filter(loan => loan?.status === 'pending')?.length || 3}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">
                    Completed Loans
                  </Typography>
                  <Typography variant="h6">
                    {agentLoans?.filter(loan => loan?.status === 'completed')?.length || 2}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* My Collections */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6">My Collections</Typography>
                <Button component={Link} to="/payments" size="small">
                  View All
                </Button>
              </Box>
              <Divider sx={{ mb: 2 }} />

              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">
                    Total Collections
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
                    Today's Collections
                  </Typography>
                  <Typography variant="h6">
                    {agentPayments?.filter(payment => {
                      const today = new Date();
                      const paymentDate = new Date(payment?.paymentDate);
                      return (
                        paymentDate.getDate() === today.getDate() &&
                        paymentDate.getMonth() === today.getMonth() &&
                        paymentDate.getFullYear() === today.getFullYear()
                      );
                    })?.length || 2}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">
                    Today's Amount
                  </Typography>
                  <Typography variant="h6">
                    ₦{(agentPayments?.filter(payment => {
                      const today = new Date();
                      const paymentDate = new Date(payment?.paymentDate);
                      return (
                        paymentDate.getDate() === today.getDate() &&
                        paymentDate.getMonth() === today.getMonth() &&
                        paymentDate.getFullYear() === today.getFullYear()
                      );
                    })?.reduce((sum, payment) => sum + payment?.amount, 0) || 8000).toLocaleString()}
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
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6">Recent Activities</Typography>
              </Box>
              <Divider sx={{ mb: 2 }} />

              <List>
                {/* Placeholder for recent activities */}
                <ListItem divider>
                  <ListItemText
                    primary="Loan #L12345 created"
                    secondary="Today, 10:30 AM"
                  />
                </ListItem>
                <ListItem divider>
                  <ListItemText
                    primary="Payment #P67890 collected"
                    secondary="Today, 09:15 AM"
                  />
                </ListItem>
                <ListItem divider>
                  <ListItemText
                    primary="Customer #C54321 verified"
                    secondary="Yesterday, 04:45 PM"
                  />
                </ListItem>
                <ListItem divider>
                  <ListItemText
                    primary="Loan #L12340 approved"
                    secondary="Yesterday, 02:30 PM"
                  />
                </ListItem>
                <ListItem>
                  <ListItemText
                    primary="Payment #P67880 collected"
                    secondary="Yesterday, 11:20 AM"
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AgentDashboard;