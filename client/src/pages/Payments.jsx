import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  Button,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  CircularProgress,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Divider,
  Autocomplete,
  InputAdornment,
  Tabs,
  Tab,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import VisibilityIcon from '@mui/icons-material/Visibility';
import PrintIcon from '@mui/icons-material/Print';
import SearchIcon from '@mui/icons-material/Search';
import ReceiptIcon from '@mui/icons-material/Receipt';
import PaymentIcon from '@mui/icons-material/Payment';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';

const Payments = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { payments, loading } = useSelector((state) => state.payments);
  const { loans } = useSelector((state) => state.loans);
  const { branches } = useSelector((state) => state.branches);

  // State for dialogs
  const [openAddDialog, setOpenAddDialog] = useState(false);
  const [openViewDialog, setOpenViewDialog] = useState(false);
  const [openReceiptDialog, setOpenReceiptDialog] = useState(false);
  const [currentPayment, setCurrentPayment] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [tabValue, setTabValue] = useState(0);
  const [paymentDate, setPaymentDate] = useState(new Date());
  
  // Form state
  const [formData, setFormData] = useState({
    loan: '',
    amount: '',
    paymentMethod: 'cash',
    reference: '',
    notes: '',
  });

  // Placeholder data for demonstration
  const paymentsData = payments || [
    {
      _id: '1',
      loan: {
        _id: '1',
        customer: {
          _id: '1',
          name: 'Adeola Johnson',
          phone: '08012345678',
        },
        loanType: 'Business Loan',
        amount: 500000,
        branch: '1',
      },
      amount: 45000,
      paymentDate: '2023-03-01T10:30:00.000Z',
      paymentMethod: 'cash',
      reference: 'PMT-001',
      notes: 'First installment',
      createdAt: '2023-03-01T10:30:00.000Z',
      createdBy: '3',
    },
    {
      _id: '2',
      loan: {
        _id: '1',
        customer: {
          _id: '1',
          name: 'Adeola Johnson',
          phone: '08012345678',
        },
        loanType: 'Business Loan',
        amount: 500000,
        branch: '1',
      },
      amount: 45000,
      paymentDate: '2023-04-01T14:45:00.000Z',
      paymentMethod: 'bank_transfer',
      reference: 'PMT-002',
      notes: 'Second installment',
      createdAt: '2023-04-01T14:45:00.000Z',
      createdBy: '3',
    },
    {
      _id: '3',
      loan: {
        _id: '4',
        customer: {
          _id: '4',
          name: 'Emeka Nwosu',
          phone: '09087654321',
        },
        loanType: 'Business Loan',
        amount: 1000000,
        branch: '2',
      },
      amount: 32000,
      paymentDate: '2023-05-05T09:15:00.000Z',
      paymentMethod: 'cash',
      reference: 'PMT-003',
      notes: 'First installment',
      createdAt: '2023-05-05T09:15:00.000Z',
      createdBy: '5',
    },
    {
      _id: '4',
      loan: {
        _id: '2',
        customer: {
          _id: '2',
          name: 'Chinedu Okonkwo',
          phone: '08098765432',
        },
        loanType: 'Personal Loan',
        amount: 200000,
        branch: '2',
      },
      amount: 38000,
      paymentDate: '2023-05-10T11:20:00.000Z',
      paymentMethod: 'pos',
      reference: 'PMT-004',
      notes: 'First installment',
      createdAt: '2023-05-10T11:20:00.000Z',
      createdBy: '5',
    },
  ];

  const loansData = loans || [
    {
      _id: '1',
      customer: {
        _id: '1',
        name: 'Adeola Johnson',
        phone: '08012345678',
      },
      loanType: 'Business Loan',
      amount: 500000,
      interestRate: 15,
      duration: 12,
      branch: '1',
      status: 'approved',
    },
    {
      _id: '2',
      customer: {
        _id: '2',
        name: 'Chinedu Okonkwo',
        phone: '08098765432',
      },
      loanType: 'Personal Loan',
      amount: 200000,
      interestRate: 18,
      duration: 6,
      branch: '2',
      status: 'approved',
    },
    {
      _id: '4',
      customer: {
        _id: '4',
        name: 'Emeka Nwosu',
        phone: '09087654321',
      },
      loanType: 'Business Loan',
      amount: 1000000,
      interestRate: 15,
      duration: 36,
      branch: '2',
      status: 'approved',
    },
  ];

  const branchesData = branches || [
    {
      _id: '1',
      name: 'Igando Branch',
    },
    {
      _id: '2',
      name: 'Abule-Egba Branch',
    },
  ];

  const paymentMethods = [
    { value: 'cash', label: 'Cash' },
    { value: 'bank_transfer', label: 'Bank Transfer' },
    { value: 'pos', label: 'POS' },
    { value: 'mobile_money', label: 'Mobile Money' },
    { value: 'cheque', label: 'Cheque' },
  ];

  useEffect(() => {
    // Fetch payments data
    // dispatch(getPayments());
    // dispatch(getLoans());
    // dispatch(getBranches());
  }, [dispatch]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleLoanChange = (event, newValue) => {
    setFormData({ ...formData, loan: newValue ? newValue._id : '' });
  };

  const handleAddPayment = () => {
    const paymentData = {
      ...formData,
      paymentDate: paymentDate.toISOString(),
    };
    // dispatch(createPayment(paymentData));
    setOpenAddDialog(false);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      loan: '',
      amount: '',
      paymentMethod: 'cash',
      reference: '',
      notes: '',
    });
    setPaymentDate(new Date());
  };

  const openView = (payment) => {
    setCurrentPayment(payment);
    setOpenViewDialog(true);
  };

  const openReceipt = (payment) => {
    setCurrentPayment(payment);
    setOpenReceiptDialog(true);
  };

  const getBranchName = (branchId) => {
    if (!branchId) return 'N/A';
    const branch = branchesData.find((b) => b._id === branchId);
    return branch ? branch.name : 'Unknown';
  };

  const getPaymentMethodLabel = (method) => {
    const paymentMethod = paymentMethods.find((m) => m.value === method);
    return paymentMethod ? paymentMethod.label : method;
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const generateReference = () => {
    const date = new Date();
    const year = date.getFullYear().toString().substr(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `PMT-${year}${month}${day}-${random}`;
  };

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

  // Filter payments based on user role and branch
  const filteredPayments = paymentsData.filter((payment) => {
    // Filter by role and branch
    if (user?.role === 'admin') return true;
    if (user?.role === 'sub-admin') return payment.loan.branch === user.branch;
    if (user?.role === 'agent') return payment.createdBy === user._id;
    return false;
  }).filter((payment) => {
    // Filter by search term
    if (!searchTerm) return true;
    const searchLower = searchTerm.toLowerCase();
    return (
      payment.loan.customer.name.toLowerCase().includes(searchLower) ||
      payment.loan.customer.phone.includes(searchTerm) ||
      payment.reference.toLowerCase().includes(searchLower) ||
      payment.amount.toString().includes(searchTerm)
    );
  }).filter((payment) => {
    // Filter by tab selection
    if (tabValue === 0) return true; // All payments
    if (tabValue === 1) return payment.paymentMethod === 'cash'; // Cash payments
    if (tabValue === 2) return payment.paymentMethod === 'bank_transfer'; // Bank transfer payments
    if (tabValue === 3) return ['pos', 'mobile_money', 'cheque'].includes(payment.paymentMethod); // Other payment methods
    return true;
  });

  // Calculate payment summary
  const paymentSummary = {
    total: filteredPayments.length,
    totalAmount: filteredPayments.reduce((sum, payment) => sum + payment.amount, 0),
    cashPayments: filteredPayments.filter((payment) => payment.paymentMethod === 'cash').length,
    cashAmount: filteredPayments
      .filter((payment) => payment.paymentMethod === 'cash')
      .reduce((sum, payment) => sum + payment.amount, 0),
    bankPayments: filteredPayments.filter((payment) => payment.paymentMethod === 'bank_transfer').length,
    bankAmount: filteredPayments
      .filter((payment) => payment.paymentMethod === 'bank_transfer')
      .reduce((sum, payment) => sum + payment.amount, 0),
    otherPayments: filteredPayments.filter((payment) => 
      ['pos', 'mobile_money', 'cheque'].includes(payment.paymentMethod)
    ).length,
    otherAmount: filteredPayments
      .filter((payment) => ['pos', 'mobile_money', 'cheque'].includes(payment.paymentMethod))
      .reduce((sum, payment) => sum + payment.amount, 0),
  };

  return (
    <Box className="payments-container">
      <Paper elevation={0} sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h4">Payments</Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setOpenAddDialog(true)}
          >
            Record Payment
          </Button>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={1}
                sx={{ p: 2, bgcolor: 'primary.light', color: 'primary.contrastText' }}
              >
                <Typography variant="h6">Total Collections</Typography>
                <Typography variant="h4">{paymentSummary.total}</Typography>
                <Typography variant="body2">
                  ₦{paymentSummary.totalAmount.toLocaleString()}
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={1}
                sx={{ p: 2, bgcolor: 'success.light', color: 'success.contrastText' }}
              >
                <Typography variant="h6">Cash</Typography>
                <Typography variant="h4">{paymentSummary.cashPayments}</Typography>
                <Typography variant="body2">
                  ₦{paymentSummary.cashAmount.toLocaleString()}
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={1}
                sx={{ p: 2, bgcolor: 'info.light', color: 'info.contrastText' }}
              >
                <Typography variant="h6">Bank Transfer</Typography>
                <Typography variant="h4">{paymentSummary.bankPayments}</Typography>
                <Typography variant="body2">
                  ₦{paymentSummary.bankAmount.toLocaleString()}
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={1}
                sx={{ p: 2, bgcolor: 'warning.light', color: 'warning.contrastText' }}
              >
                <Typography variant="h6">Other Methods</Typography>
                <Typography variant="h4">{paymentSummary.otherPayments}</Typography>
                <Typography variant="body2">
                  ₦{paymentSummary.otherAmount.toLocaleString()}
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                placeholder="Search by customer name, phone or reference"
                value={searchTerm}
                onChange={handleSearch}
                InputProps={{
                  startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Tabs value={tabValue} onChange={handleTabChange} aria-label="payment tabs">
                <Tab label="All" />
                <Tab label="Cash" />
                <Tab label="Bank Transfer" />
                <Tab label="Other" />
              </Tabs>
            </Grid>
          </Grid>
        </Box>

        <TableContainer component={Paper} elevation={1}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Reference</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell>Loan Type</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Payment Date</TableCell>
                <TableCell>Method</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredPayments.map((payment) => (
                <TableRow key={payment._id}>
                  <TableCell>{payment.reference}</TableCell>
                  <TableCell>{payment.loan.customer.name}</TableCell>
                  <TableCell>{payment.loan.loanType}</TableCell>
                  <TableCell>₦{payment.amount.toLocaleString()}</TableCell>
                  <TableCell>
                    {new Date(payment.paymentDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={getPaymentMethodLabel(payment.paymentMethod)}
                      color={
                        payment.paymentMethod === 'cash'
                          ? 'success'
                          : payment.paymentMethod === 'bank_transfer'
                          ? 'info'
                          : 'warning'
                      }
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <IconButton color="info" onClick={() => openView(payment)}>
                      <VisibilityIcon />
                    </IconButton>
                    <IconButton color="primary" onClick={() => openReceipt(payment)}>
                      <ReceiptIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Add Payment Dialog */}
      <Dialog open={openAddDialog} onClose={() => setOpenAddDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Record New Payment</DialogTitle>
        <DialogContent>
          <Box component="form" sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Autocomplete
                  options={loansData.filter(loan => 
                    loan.status === 'approved' && 
                    (user?.role === 'admin' || loan.branch === user?.branch)
                  )}
                  getOptionLabel={(option) => 
                    `${option.customer.name} - ${option.loanType} (₦${option.amount.toLocaleString()})`
                  }
                  value={loansData.find(loan => loan._id === formData.loan) || null}
                  onChange={handleLoanChange}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Select Loan"
                      required
                      fullWidth
                      helperText="Only approved loans can receive payments"
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  margin="normal"
                  label="Payment Amount (₦)"
                  name="amount"
                  type="number"
                  value={formData.amount}
                  onChange={handleInputChange}
                  InputProps={{
                    startAdornment: <InputAdornment position="start">₦</InputAdornment>,
                  }}
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <DatePicker
                    label="Payment Date"
                    value={paymentDate}
                    onChange={(newValue) => setPaymentDate(newValue)}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        fullWidth
                        margin="normal"
                        required
                      />
                    )}
                  />
                </LocalizationProvider>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth margin="normal" required>
                  <InputLabel>Payment Method</InputLabel>
                  <Select
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    label="Payment Method"
                    onChange={handleInputChange}
                  >
                    {paymentMethods.map((method) => (
                      <MenuItem key={method.value} value={method.value}>
                        {method.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  margin="normal"
                  label="Reference Number"
                  name="reference"
                  value={formData.reference || generateReference()}
                  onChange={handleInputChange}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  margin="normal"
                  label="Notes"
                  name="notes"
                  multiline
                  rows={3}
                  value={formData.notes}
                  onChange={handleInputChange}
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenAddDialog(false)}>Cancel</Button>
          <Button
            onClick={handleAddPayment}
            variant="contained"
            color="primary"
            disabled={
              !formData.loan ||
              !formData.amount ||
              !formData.paymentMethod ||
              !formData.reference
            }
          >
            Record Payment
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Payment Dialog */}
      <Dialog open={openViewDialog} onClose={() => setOpenViewDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Payment Details</DialogTitle>
        <DialogContent>
          {currentPayment && (
            <Box sx={{ mt: 2 }}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="h5">Payment #{currentPayment.reference}</Typography>
                    <Chip
                      label={getPaymentMethodLabel(currentPayment.paymentMethod)}
                      color={
                        currentPayment.paymentMethod === 'cash'
                          ? 'success'
                          : currentPayment.paymentMethod === 'bank_transfer'
                          ? 'info'
                          : 'warning'
                      }
                    />
                  </Box>
                  <Divider sx={{ my: 2 }} />
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom>Customer Information</Typography>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Name</Typography>
                    <Typography variant="body1">{currentPayment.loan.customer.name}</Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Phone</Typography>
                    <Typography variant="body1">{currentPayment.loan.customer.phone}</Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Branch</Typography>
                    <Typography variant="body1">{getBranchName(currentPayment.loan.branch)}</Typography>
                  </Box>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom>Payment Information</Typography>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Amount</Typography>
                    <Typography variant="body1">₦{currentPayment.amount.toLocaleString()}</Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Payment Date</Typography>
                    <Typography variant="body1">
                      {new Date(currentPayment.paymentDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Payment Method</Typography>
                    <Typography variant="body1">{getPaymentMethodLabel(currentPayment.paymentMethod)}</Typography>
                  </Box>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom>Loan Information</Typography>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Loan Type</Typography>
                    <Typography variant="body1">{currentPayment.loan.loanType}</Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Loan Amount</Typography>
                    <Typography variant="body1">₦{currentPayment.loan.amount.toLocaleString()}</Typography>
                  </Box>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom>Additional Information</Typography>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Reference Number</Typography>
                    <Typography variant="body1">{currentPayment.reference}</Typography>
                  </Box>
                  {currentPayment.notes && (
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" color="text.secondary">Notes</Typography>
                      <Typography variant="body1">{currentPayment.notes}</Typography>
                    </Box>
                  )}
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">
                    Recorded on: {new Date(currentPayment.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            startIcon={<PrintIcon />}
            onClick={() => {
              setOpenViewDialog(false);
              openReceipt(currentPayment);
            }}
            color="primary"
          >
            Print Receipt
          </Button>
          <Button onClick={() => setOpenViewDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Receipt Dialog */}
      <Dialog open={openReceiptDialog} onClose={() => setOpenReceiptDialog(false)} maxWidth="sm" fullWidth>
        <DialogContent>
          {currentPayment && (
            <Box sx={{ p: 2 }} className="receipt-container">
              <Box sx={{ textAlign: 'center', mb: 3 }}>
                <Typography variant="h5" gutterBottom>POTTERS BANK</Typography>
                <Typography variant="body1">{getBranchName(currentPayment.loan.branch)}</Typography>
                <Typography variant="body2">Payment Receipt</Typography>
              </Box>
              
              <Divider sx={{ mb: 3 }} />
              
              <Box sx={{ mb: 3 }}>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">Receipt No:</Typography>
                    <Typography variant="body1">{currentPayment.reference}</Typography>
                  </Grid>
                  <Grid item xs={6} sx={{ textAlign: 'right' }}>
                    <Typography variant="body2" color="text.secondary">Date:</Typography>
                    <Typography variant="body1">
                      {new Date(currentPayment.paymentDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </Typography>
                  </Grid>
                </Grid>
              </Box>
              
              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" color="text.secondary">Customer:</Typography>
                <Typography variant="body1">{currentPayment.loan.customer.name}</Typography>
                <Typography variant="body2">{currentPayment.loan.customer.phone}</Typography>
              </Box>
              
              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" color="text.secondary">Payment Details:</Typography>
                <TableContainer component={Paper} variant="outlined" sx={{ mt: 1 }}>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Description</TableCell>
                        <TableCell align="right">Amount</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      <TableRow>
                        <TableCell>
                          {currentPayment.loan.loanType} Repayment
                        </TableCell>
                        <TableCell align="right">₦{currentPayment.amount.toLocaleString()}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell colSpan={1} align="right">Total:</TableCell>
                        <TableCell align="right">
                          <Typography variant="body1" fontWeight="bold">
                            ₦{currentPayment.amount.toLocaleString()}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
              
              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" color="text.secondary">Payment Method:</Typography>
                <Typography variant="body1">{getPaymentMethodLabel(currentPayment.paymentMethod)}</Typography>
              </Box>
              
              {currentPayment.notes && (
                <Box sx={{ mb: 3 }}>
                  <Typography variant="body2" color="text.secondary">Notes:</Typography>
                  <Typography variant="body1">{currentPayment.notes}</Typography>
                </Box>
              )}
              
              <Divider sx={{ mb: 3 }} />
              
              <Box sx={{ textAlign: 'center', mb: 3 }}>
                <Typography variant="body2">Thank you for your payment!</Typography>
                <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                  This is a computer-generated receipt and does not require a signature.
                </Typography>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button startIcon={<PrintIcon />} onClick={() => window.print()} color="primary">
            Print
          </Button>
          <Button onClick={() => setOpenReceiptDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Payments;