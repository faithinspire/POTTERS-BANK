import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import {
  Box,
  Paper,
  Typography,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Tabs,
  Tab,
  CircularProgress,
  Divider,
} from '@mui/material';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const Reports = () => {
  const { user } = useSelector((state) => state.auth);
  const { branches } = useSelector((state) => state.branches);
  const { loans } = useSelector((state) => state.loans);
  const { payments } = useSelector((state) => state.payments);

  const [loading, setLoading] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [reportType, setReportType] = useState('loan');
  const [timeRange, setTimeRange] = useState('month');
  const [branchFilter, setBranchFilter] = useState('all');
  const [startDate, setStartDate] = useState(new Date(new Date().setMonth(new Date().getMonth() - 1)));
  const [endDate, setEndDate] = useState(new Date());

  // Placeholder data for demonstration
  const branchesData = branches || [
    { _id: '1', name: 'Igando Branch' },
    { _id: '2', name: 'Abule-Egba Branch' },
  ];

  const loansData = loans || [
    {
      _id: '1',
      customer: { name: 'Adeola Johnson' },
      loanType: 'Business Loan',
      amount: 500000,
      interestRate: 15,
      duration: 12,
      status: 'approved',
      branch: '1',
      createdAt: '2023-01-15T10:30:00.000Z',
    },
    {
      _id: '2',
      customer: { name: 'Chinedu Okonkwo' },
      loanType: 'Personal Loan',
      amount: 200000,
      interestRate: 18,
      duration: 6,
      status: 'approved',
      branch: '2',
      createdAt: '2023-02-10T14:45:00.000Z',
    },
    {
      _id: '3',
      customer: { name: 'Fatima Ibrahim' },
      loanType: 'Business Loan',
      amount: 750000,
      interestRate: 15,
      duration: 24,
      status: 'approved',
      branch: '1',
      createdAt: '2023-03-05T09:15:00.000Z',
    },
    {
      _id: '4',
      customer: { name: 'Emeka Nwosu' },
      loanType: 'Business Loan',
      amount: 1000000,
      interestRate: 15,
      duration: 36,
      status: 'approved',
      branch: '2',
      createdAt: '2023-04-20T11:20:00.000Z',
    },
    {
      _id: '5',
      customer: { name: 'Blessing Adeyemi' },
      loanType: 'Personal Loan',
      amount: 150000,
      interestRate: 18,
      duration: 6,
      status: 'approved',
      branch: '1',
      createdAt: '2023-05-15T13:10:00.000Z',
    },
  ];

  const paymentsData = payments || [
    {
      _id: '1',
      loan: {
        _id: '1',
        customer: { name: 'Adeola Johnson' },
        loanType: 'Business Loan',
        amount: 500000,
        branch: '1',
      },
      amount: 45000,
      paymentDate: '2023-03-01T10:30:00.000Z',
      paymentMethod: 'cash',
      createdAt: '2023-03-01T10:30:00.000Z',
    },
    {
      _id: '2',
      loan: {
        _id: '1',
        customer: { name: 'Adeola Johnson' },
        loanType: 'Business Loan',
        amount: 500000,
        branch: '1',
      },
      amount: 45000,
      paymentDate: '2023-04-01T14:45:00.000Z',
      paymentMethod: 'bank_transfer',
      createdAt: '2023-04-01T14:45:00.000Z',
    },
    {
      _id: '3',
      loan: {
        _id: '4',
        customer: { name: 'Emeka Nwosu' },
        loanType: 'Business Loan',
        amount: 1000000,
        branch: '2',
      },
      amount: 32000,
      paymentDate: '2023-05-05T09:15:00.000Z',
      paymentMethod: 'cash',
      createdAt: '2023-05-05T09:15:00.000Z',
    },
    {
      _id: '4',
      loan: {
        _id: '2',
        customer: { name: 'Chinedu Okonkwo' },
        loanType: 'Personal Loan',
        amount: 200000,
        branch: '2',
      },
      amount: 38000,
      paymentDate: '2023-05-10T11:20:00.000Z',
      paymentMethod: 'pos',
      createdAt: '2023-05-10T11:20:00.000Z',
    },
    {
      _id: '5',
      loan: {
        _id: '3',
        customer: { name: 'Fatima Ibrahim' },
        loanType: 'Business Loan',
        amount: 750000,
        branch: '1',
      },
      amount: 65000,
      paymentDate: '2023-05-15T13:10:00.000Z',
      paymentMethod: 'cash',
      createdAt: '2023-05-15T13:10:00.000Z',
    },
    {
      _id: '6',
      loan: {
        _id: '5',
        customer: { name: 'Blessing Adeyemi' },
        loanType: 'Personal Loan',
        amount: 150000,
        branch: '1',
      },
      amount: 28000,
      paymentDate: '2023-06-01T10:30:00.000Z',
      paymentMethod: 'bank_transfer',
      createdAt: '2023-06-01T10:30:00.000Z',
    },
  ];

  useEffect(() => {
    // Fetch data for reports
    // dispatch(getLoans());
    // dispatch(getPayments());
    // dispatch(getBranches());
  }, []);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleReportTypeChange = (event) => {
    setReportType(event.target.value);
  };

  const handleTimeRangeChange = (event) => {
    setTimeRange(event.target.value);
    
    // Update date range based on selected time range
    const now = new Date();
    let start = new Date();
    
    switch(event.target.value) {
      case 'week':
        start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7);
        break;
      case 'month':
        start = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
        break;
      case 'quarter':
        start = new Date(now.getFullYear(), now.getMonth() - 3, now.getDate());
        break;
      case 'year':
        start = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
        break;
      default:
        start = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
    }
    
    setStartDate(start);
    setEndDate(now);
  };

  const handleBranchFilterChange = (event) => {
    setBranchFilter(event.target.value);
  };

  const generateReport = () => {
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  // Filter data based on user role, branch, and date range
  const filterData = (data, dateField) => {
    return data.filter(item => {
      // Filter by user role and branch
      if (user?.role === 'admin') {
        if (branchFilter !== 'all' && item.branch !== branchFilter && item.loan?.branch !== branchFilter) {
          return false;
        }
      } else if (user?.role === 'sub-admin') {
        if (item.branch !== user.branch && item.loan?.branch !== user.branch) {
          return false;
        }
      } else if (user?.role === 'agent') {
        if (item.createdBy !== user._id) {
          return false;
        }
      }
      
      // Filter by date range
      const itemDate = new Date(item[dateField]);
      return itemDate >= startDate && itemDate <= endDate;
    });
  };

  // Prepare data for charts
  const prepareChartData = () => {
    if (reportType === 'loan') {
      const filteredLoans = filterData(loansData, 'createdAt');
      
      // Group loans by month or branch based on tab
      if (tabValue === 0) { // Loan Amount by Period
        const loansByMonth = {};
        filteredLoans.forEach(loan => {
          const date = new Date(loan.createdAt);
          const monthYear = `${date.toLocaleString('default', { month: 'short' })} ${date.getFullYear()}`;
          
          if (!loansByMonth[monthYear]) {
            loansByMonth[monthYear] = {
              name: monthYear,
              amount: 0,
              count: 0,
            };
          }
          
          loansByMonth[monthYear].amount += loan.amount;
          loansByMonth[monthYear].count += 1;
        });
        
        return Object.values(loansByMonth).sort((a, b) => {
          const [monthA, yearA] = a.name.split(' ');
          const [monthB, yearB] = b.name.split(' ');
          return new Date(`${monthA} 1, ${yearA}`) - new Date(`${monthB} 1, ${yearB}`);
        });
      } else if (tabValue === 1) { // Loan Distribution by Branch
        const loansByBranch = {};
        branchesData.forEach(branch => {
          loansByBranch[branch._id] = {
            name: branch.name,
            amount: 0,
            count: 0,
          };
        });
        
        filteredLoans.forEach(loan => {
          if (loansByBranch[loan.branch]) {
            loansByBranch[loan.branch].amount += loan.amount;
            loansByBranch[loan.branch].count += 1;
          }
        });
        
        return Object.values(loansByBranch);
      } else if (tabValue === 2) { // Loan Types Distribution
        const loansByType = {};
        filteredLoans.forEach(loan => {
          if (!loansByType[loan.loanType]) {
            loansByType[loan.loanType] = {
              name: loan.loanType,
              value: 0,
              count: 0,
            };
          }
          
          loansByType[loan.loanType].value += loan.amount;
          loansByType[loan.loanType].count += 1;
        });
        
        return Object.values(loansByType);
      }
    } else if (reportType === 'payment') {
      const filteredPayments = filterData(paymentsData, 'paymentDate');
      
      if (tabValue === 0) { // Payment Collection by Period
        const paymentsByMonth = {};
        filteredPayments.forEach(payment => {
          const date = new Date(payment.paymentDate);
          const monthYear = `${date.toLocaleString('default', { month: 'short' })} ${date.getFullYear()}`;
          
          if (!paymentsByMonth[monthYear]) {
            paymentsByMonth[monthYear] = {
              name: monthYear,
              amount: 0,
              count: 0,
            };
          }
          
          paymentsByMonth[monthYear].amount += payment.amount;
          paymentsByMonth[monthYear].count += 1;
        });
        
        return Object.values(paymentsByMonth).sort((a, b) => {
          const [monthA, yearA] = a.name.split(' ');
          const [monthB, yearB] = b.name.split(' ');
          return new Date(`${monthA} 1, ${yearA}`) - new Date(`${monthB} 1, ${yearB}`);
        });
      } else if (tabValue === 1) { // Payment Collection by Branch
        const paymentsByBranch = {};
        branchesData.forEach(branch => {
          paymentsByBranch[branch._id] = {
            name: branch.name,
            amount: 0,
            count: 0,
          };
        });
        
        filteredPayments.forEach(payment => {
          const branchId = payment.loan?.branch;
          if (paymentsByBranch[branchId]) {
            paymentsByBranch[branchId].amount += payment.amount;
            paymentsByBranch[branchId].count += 1;
          }
        });
        
        return Object.values(paymentsByBranch);
      } else if (tabValue === 2) { // Payment Methods Distribution
        const paymentsByMethod = {};
        const methodLabels = {
          cash: 'Cash',
          bank_transfer: 'Bank Transfer',
          pos: 'POS',
          mobile_money: 'Mobile Money',
          cheque: 'Cheque',
        };
        
        filteredPayments.forEach(payment => {
          const methodName = methodLabels[payment.paymentMethod] || payment.paymentMethod;
          
          if (!paymentsByMethod[methodName]) {
            paymentsByMethod[methodName] = {
              name: methodName,
              value: 0,
              count: 0,
            };
          }
          
          paymentsByMethod[methodName].value += payment.amount;
          paymentsByMethod[methodName].count += 1;
        });
        
        return Object.values(paymentsByMethod);
      }
    }
    
    return [];
  };

  const chartData = prepareChartData();

  // Colors for charts
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

  // Render appropriate chart based on report type and tab
  const renderChart = () => {
    if (chartData.length === 0) {
      return (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 300 }}>
          <Typography variant="body1" color="text.secondary">
            No data available for the selected filters
          </Typography>
        </Box>
      );
    }

    if ((reportType === 'loan' && tabValue === 2) || (reportType === 'payment' && tabValue === 2)) {
      // Pie chart for loan types or payment methods
      return (
        <ResponsiveContainer width="100%" height={400}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={true}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={150}
              fill="#8884d8"
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => [`₦${value.toLocaleString()}`, 'Amount']}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      );
    } else if (tabValue === 1) {
      // Bar chart for branch distribution
      return (
        <ResponsiveContainer width="100%" height={400}>
          <BarChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip formatter={(value) => [`₦${value.toLocaleString()}`, 'Amount']} />
            <Legend />
            <Bar dataKey="amount" name="Amount (₦)" fill="#8884d8" />
            <Bar dataKey="count" name="Count" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      );
    } else {
      // Line chart for time series
      return (
        <ResponsiveContainer width="100%" height={400}>
          <LineChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis yAxisId="left" orientation="left" stroke="#8884d8" />
            <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" />
            <Tooltip formatter={(value, name) => [
              name === 'amount' ? `₦${value.toLocaleString()}` : value,
              name === 'amount' ? 'Amount' : 'Count'
            ]} />
            <Legend />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="amount"
              name="Amount (₦)"
              stroke="#8884d8"
              activeDot={{ r: 8 }}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="count"
              name="Count"
              stroke="#82ca9d"
            />
          </LineChart>
        </ResponsiveContainer>
      );
    }
  };

  // Calculate summary statistics
  const calculateSummary = () => {
    if (reportType === 'loan') {
      const filteredLoans = filterData(loansData, 'createdAt');
      
      return {
        count: filteredLoans.length,
        totalAmount: filteredLoans.reduce((sum, loan) => sum + loan.amount, 0),
        averageAmount: filteredLoans.length > 0 
          ? filteredLoans.reduce((sum, loan) => sum + loan.amount, 0) / filteredLoans.length 
          : 0,
        maxAmount: filteredLoans.length > 0 
          ? Math.max(...filteredLoans.map(loan => loan.amount)) 
          : 0,
        minAmount: filteredLoans.length > 0 
          ? Math.min(...filteredLoans.map(loan => loan.amount)) 
          : 0,
      };
    } else if (reportType === 'payment') {
      const filteredPayments = filterData(paymentsData, 'paymentDate');
      
      return {
        count: filteredPayments.length,
        totalAmount: filteredPayments.reduce((sum, payment) => sum + payment.amount, 0),
        averageAmount: filteredPayments.length > 0 
          ? filteredPayments.reduce((sum, payment) => sum + payment.amount, 0) / filteredPayments.length 
          : 0,
        maxAmount: filteredPayments.length > 0 
          ? Math.max(...filteredPayments.map(payment => payment.amount)) 
          : 0,
        minAmount: filteredPayments.length > 0 
          ? Math.min(...filteredPayments.map(payment => payment.amount)) 
          : 0,
      };
    }
    
    return {
      count: 0,
      totalAmount: 0,
      averageAmount: 0,
      maxAmount: 0,
      minAmount: 0,
    };
  };

  const summary = calculateSummary();

  // Get tab labels based on report type
  const getTabLabels = () => {
    if (reportType === 'loan') {
      return ['Loan Trends', 'Branch Distribution', 'Loan Types'];
    } else if (reportType === 'payment') {
      return ['Collection Trends', 'Branch Collections', 'Payment Methods'];
    }
    return ['', '', ''];
  };

  const tabLabels = getTabLabels();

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
    <Box className="reports-container">
      <Paper elevation={0} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          Reports & Analytics
        </Typography>

        <Box sx={{ mb: 4 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Report Type</InputLabel>
                <Select
                  value={reportType}
                  label="Report Type"
                  onChange={handleReportTypeChange}
                >
                  <MenuItem value="loan">Loan Reports</MenuItem>
                  <MenuItem value="payment">Payment Reports</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Time Range</InputLabel>
                <Select
                  value={timeRange}
                  label="Time Range"
                  onChange={handleTimeRangeChange}
                >
                  <MenuItem value="week">Last 7 Days</MenuItem>
                  <MenuItem value="month">Last 30 Days</MenuItem>
                  <MenuItem value="quarter">Last 3 Months</MenuItem>
                  <MenuItem value="year">Last 12 Months</MenuItem>
                  <MenuItem value="custom">Custom Range</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            {timeRange === 'custom' && (
              <>
                <Grid item xs={12} md={2}>
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                      label="Start Date"
                      value={startDate}
                      onChange={(newValue) => setStartDate(newValue)}
                      renderInput={(params) => <TextField {...params} fullWidth />}
                    />
                  </LocalizationProvider>
                </Grid>
                <Grid item xs={12} md={2}>
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                      label="End Date"
                      value={endDate}
                      onChange={(newValue) => setEndDate(newValue)}
                      renderInput={(params) => <TextField {...params} fullWidth />}
                    />
                  </LocalizationProvider>
                </Grid>
              </>
            )}
            {user?.role === 'admin' && (
              <Grid item xs={12} md={timeRange === 'custom' ? 2 : 3}>
                <FormControl fullWidth>
                  <InputLabel>Branch</InputLabel>
                  <Select
                    value={branchFilter}
                    label="Branch"
                    onChange={handleBranchFilterChange}
                  >
                    <MenuItem value="all">All Branches</MenuItem>
                    {branchesData.map((branch) => (
                      <MenuItem key={branch._id} value={branch._id}>
                        {branch.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            )}
            <Grid item xs={12} md={timeRange === 'custom' ? 2 : 3}>
              <Button
                variant="contained"
                color="primary"
                fullWidth
                onClick={generateReport}
              >
                Generate Report
              </Button>
            </Grid>
          </Grid>
        </Box>

        <Box sx={{ mb: 4 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={1}
                sx={{ p: 2, bgcolor: 'primary.light', color: 'primary.contrastText' }}
              >
                <Typography variant="h6">
                  {reportType === 'loan' ? 'Total Loans' : 'Total Payments'}
                </Typography>
                <Typography variant="h4">{summary.count}</Typography>
                <Typography variant="body2">
                  ₦{summary.totalAmount.toLocaleString()}
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={1}
                sx={{ p: 2, bgcolor: 'success.light', color: 'success.contrastText' }}
              >
                <Typography variant="h6">Average Amount</Typography>
                <Typography variant="h4">₦{summary.averageAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}</Typography>
                <Typography variant="body2">
                  Per {reportType === 'loan' ? 'loan' : 'payment'}
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={1}
                sx={{ p: 2, bgcolor: 'info.light', color: 'info.contrastText' }}
              >
                <Typography variant="h6">Highest Amount</Typography>
                <Typography variant="h4">₦{summary.maxAmount.toLocaleString()}</Typography>
                <Typography variant="body2">
                  Maximum {reportType === 'loan' ? 'loan' : 'payment'}
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={1}
                sx={{ p: 2, bgcolor: 'warning.light', color: 'warning.contrastText' }}
              >
                <Typography variant="h6">Lowest Amount</Typography>
                <Typography variant="h4">₦{summary.minAmount.toLocaleString()}</Typography>
                <Typography variant="body2">
                  Minimum {reportType === 'loan' ? 'loan' : 'payment'}
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Box>

        <Box sx={{ width: '100%' }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
            <Tabs value={tabValue} onChange={handleTabChange} aria-label="report tabs">
              <Tab label={tabLabels[0]} />
              <Tab label={tabLabels[1]} />
              <Tab label={tabLabels[2]} />
            </Tabs>
          </Box>
          <Paper elevation={1} sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              {reportType === 'loan' 
                ? (tabValue === 0 
                  ? 'Loan Disbursement Trends' 
                  : tabValue === 1 
                    ? 'Loan Distribution by Branch' 
                    : 'Loan Types Distribution')
                : (tabValue === 0 
                  ? 'Payment Collection Trends' 
                  : tabValue === 1 
                    ? 'Payment Collection by Branch' 
                    : 'Payment Methods Distribution')
              }
            </Typography>
            <Divider sx={{ mb: 2 }} />
            {renderChart()}
          </Paper>
        </Box>
      </Paper>
    </Box>
  );
};

export default Reports;