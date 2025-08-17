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
  Stepper,
  Step,
  StepLabel,
  Autocomplete,
  InputAdornment,
  Tabs,
  Tab,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import SearchIcon from '@mui/icons-material/Search';
import ReceiptIcon from '@mui/icons-material/Receipt';
import PrintIcon from '@mui/icons-material/Print';

const Loans = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { loans, loading } = useSelector((state) => state.loans);
  const { customers } = useSelector((state) => state.customers);
  const { branches } = useSelector((state) => state.branches);

  // State for dialogs
  const [openAddDialog, setOpenAddDialog] = useState(false);
  const [openViewDialog, setOpenViewDialog] = useState(false);
  const [openApproveDialog, setOpenApproveDialog] = useState(false);
  const [openRejectDialog, setOpenRejectDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [currentLoan, setCurrentLoan] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [tabValue, setTabValue] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  
  // Form state
  const [formData, setFormData] = useState({
    customer: '',
    loanType: '',
    amount: '',
    interestRate: '',
    duration: '',
    purpose: '',
    collateral: '',
    collateralValue: '',
    branch: user?.branch || '',
    status: 'pending',
  });

  // Placeholder data for demonstration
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
      purpose: 'Business expansion',
      collateral: 'Property deed',
      collateralValue: 750000,
      branch: '1',
      status: 'approved',
      approvedBy: '2',
      approvedAt: '2023-02-01T10:30:00.000Z',
      createdAt: '2023-01-15T10:30:00.000Z',
      createdBy: '3',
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
      purpose: 'Medical expenses',
      collateral: 'Vehicle papers',
      collateralValue: 350000,
      branch: '2',
      status: 'pending',
      createdAt: '2023-02-20T14:45:00.000Z',
      createdBy: '5',
    },
    {
      _id: '3',
      customer: {
        _id: '3',
        name: 'Funke Adebayo',
        phone: '07012345678',
      },
      loanType: 'Education Loan',
      amount: 300000,
      interestRate: 12,
      duration: 24,
      purpose: 'Tuition fees',
      collateral: 'Fixed deposit',
      collateralValue: 400000,
      branch: '1',
      status: 'rejected',
      rejectedBy: '2',
      rejectionReason: 'Insufficient collateral value',
      rejectedAt: '2023-03-15T09:15:00.000Z',
      createdAt: '2023-03-10T09:15:00.000Z',
      createdBy: '3',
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
      purpose: 'Start-up capital',
      collateral: 'Property deed',
      collateralValue: 1500000,
      branch: '2',
      status: 'approved',
      approvedBy: '6',
      approvedAt: '2023-04-05T11:20:00.000Z',
      createdAt: '2023-03-25T11:20:00.000Z',
      createdBy: '5',
    },
  ];

  const customersData = customers || [
    {
      _id: '1',
      name: 'Adeola Johnson',
      phone: '08012345678',
      branch: '1',
      isVerified: true,
    },
    {
      _id: '2',
      name: 'Chinedu Okonkwo',
      phone: '08098765432',
      branch: '2',
      isVerified: true,
    },
    {
      _id: '3',
      name: 'Funke Adebayo',
      phone: '07012345678',
      branch: '1',
      isVerified: true,
    },
    {
      _id: '4',
      name: 'Emeka Nwosu',
      phone: '09087654321',
      branch: '2',
      isVerified: true,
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

  const loanTypes = [
    { value: 'Personal Loan', label: 'Personal Loan', rate: 18 },
    { value: 'Business Loan', label: 'Business Loan', rate: 15 },
    { value: 'Education Loan', label: 'Education Loan', rate: 12 },
    { value: 'Mortgage Loan', label: 'Mortgage Loan', rate: 10 },
    { value: 'Agricultural Loan', label: 'Agricultural Loan', rate: 8 },
  ];

  const steps = ['Customer Information', 'Loan Details', 'Collateral Information', 'Review & Submit'];

  useEffect(() => {
    // Fetch loans data
    // dispatch(getLoans());
    // dispatch(getCustomers());
    // dispatch(getBranches());
  }, [dispatch]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Auto-set interest rate based on loan type
    if (name === 'loanType') {
      const selectedLoanType = loanTypes.find((type) => type.value === value);
      if (selectedLoanType) {
        setFormData((prev) => ({ ...prev, interestRate: selectedLoanType.rate }));
      }
    }
  };

  const handleCustomerChange = (event, newValue) => {
    setFormData({ ...formData, customer: newValue ? newValue._id : '' });
  };

  const handleAddLoan = () => {
    // dispatch(createLoan(formData));
    setOpenAddDialog(false);
    resetForm();
    setActiveStep(0);
  };

  const handleApproveLoan = () => {
    // dispatch(approveLoan(currentLoan._id));
    setOpenApproveDialog(false);
  };

  const handleRejectLoan = (rejectionReason) => {
    // dispatch(rejectLoan(currentLoan._id, { rejectionReason }));
    setOpenRejectDialog(false);
  };

  const handleDeleteLoan = () => {
    // dispatch(deleteLoan(currentLoan._id));
    setOpenDeleteDialog(false);
  };

  const resetForm = () => {
    setFormData({
      customer: '',
      loanType: '',
      amount: '',
      interestRate: '',
      duration: '',
      purpose: '',
      collateral: '',
      collateralValue: '',
      branch: user?.branch || '',
      status: 'pending',
    });
  };

  const openView = (loan) => {
    setCurrentLoan(loan);
    setOpenViewDialog(true);
  };

  const openApprove = (loan) => {
    setCurrentLoan(loan);
    setOpenApproveDialog(true);
  };

  const openReject = (loan) => {
    setCurrentLoan(loan);
    setOpenRejectDialog(true);
  };

  const openDelete = (loan) => {
    setCurrentLoan(loan);
    setOpenDeleteDialog(true);
  };

  const getBranchName = (branchId) => {
    if (!branchId) return 'N/A';
    const branch = branchesData.find((b) => b._id === branchId);
    return branch ? branch.name : 'Unknown';
  };

  const getCustomerName = (customerId) => {
    if (!customerId) return 'N/A';
    const customer = customersData.find((c) => c._id === customerId);
    return customer ? customer.name : 'Unknown Customer';
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const getStatusChip = (status) => {
    switch (status) {
      case 'approved':
        return <Chip icon={<CheckCircleIcon />} label="Approved" color="success" size="small" />;
      case 'rejected':
        return <Chip icon={<CancelIcon />} label="Rejected" color="error" size="small" />;
      case 'pending':
        return <Chip label="Pending" color="warning" size="small" />;
      default:
        return <Chip label={status} size="small" />;
    }
  };

  const canApproveLoan = (loan) => {
    return (
      loan.status === 'pending' &&
      (user?.role === 'admin' || (user?.role === 'sub-admin' && loan.branch === user.branch))
    );
  };

  const canManageLoan = (loan) => {
    if (user?.role === 'admin') return true;
    if (user?.role === 'sub-admin' && loan.branch === user.branch) return true;
    if (user?.role === 'agent' && loan.createdBy === user._id) return true;
    return false;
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

  // Filter loans based on user role and branch
  const filteredLoans = loansData.filter((loan) => {
    // Filter by role and branch
    if (user?.role === 'admin') return true;
    if (user?.role === 'sub-admin') return loan.branch === user.branch;
    if (user?.role === 'agent') return loan.createdBy === user._id;
    return false;
  }).filter((loan) => {
    // Filter by search term
    if (!searchTerm) return true;
    const searchLower = searchTerm.toLowerCase();
    return (
      loan.customer.name.toLowerCase().includes(searchLower) ||
      loan.customer.phone.includes(searchTerm) ||
      loan.loanType.toLowerCase().includes(searchLower) ||
      loan.amount.toString().includes(searchTerm)
    );
  }).filter((loan) => {
    // Filter by tab selection
    if (tabValue === 0) return true; // All loans
    if (tabValue === 1) return loan.status === 'pending'; // Pending loans
    if (tabValue === 2) return loan.status === 'approved'; // Approved loans
    if (tabValue === 3) return loan.status === 'rejected'; // Rejected loans
    return true;
  });

  // Calculate loan summary
  const loanSummary = {
    total: filteredLoans.length,
    pending: filteredLoans.filter((loan) => loan.status === 'pending').length,
    approved: filteredLoans.filter((loan) => loan.status === 'approved').length,
    rejected: filteredLoans.filter((loan) => loan.status === 'rejected').length,
    totalAmount: filteredLoans.reduce((sum, loan) => sum + loan.amount, 0),
    approvedAmount: filteredLoans
      .filter((loan) => loan.status === 'approved')
      .reduce((sum, loan) => sum + loan.amount, 0),
  };

  // Render form step content
  const getStepContent = (step) => {
    switch (step) {
      case 0: // Customer Information
        return (
          <Box sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Autocomplete
                  options={customersData.filter(c => c.isVerified && (user?.role === 'admin' || c.branch === user?.branch))}
                  getOptionLabel={(option) => `${option.name} (${option.phone})`}
                  value={customersData.find(c => c._id === formData.customer) || null}
                  onChange={handleCustomerChange}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Select Customer"
                      required
                      fullWidth
                      helperText="Only verified customers can apply for loans"
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth margin="normal" required>
                  <InputLabel>Branch</InputLabel>
                  <Select
                    name="branch"
                    value={formData.branch}
                    label="Branch"
                    onChange={handleInputChange}
                    disabled={user?.role !== 'admin'}
                  >
                    {branchesData.map((branch) => (
                      <MenuItem
                        key={branch._id}
                        value={branch._id}
                        disabled={
                          user?.role !== 'admin' && branch._id !== user?.branch
                        }
                      >
                        {branch.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </Box>
        );
      case 1: // Loan Details
        return (
          <Box sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth margin="normal" required>
                  <InputLabel>Loan Type</InputLabel>
                  <Select
                    name="loanType"
                    value={formData.loanType}
                    label="Loan Type"
                    onChange={handleInputChange}
                  >
                    {loanTypes.map((type) => (
                      <MenuItem key={type.value} value={type.value}>
                        {type.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  margin="normal"
                  label="Loan Amount (₦)"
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
                <TextField
                  fullWidth
                  margin="normal"
                  label="Interest Rate (%)"
                  name="interestRate"
                  type="number"
                  value={formData.interestRate}
                  onChange={handleInputChange}
                  InputProps={{
                    endAdornment: <InputAdornment position="end">%</InputAdornment>,
                  }}
                  required
                  disabled={formData.loanType !== ''}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  margin="normal"
                  label="Duration (Months)"
                  name="duration"
                  type="number"
                  value={formData.duration}
                  onChange={handleInputChange}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  margin="normal"
                  label="Loan Purpose"
                  name="purpose"
                  multiline
                  rows={3}
                  value={formData.purpose}
                  onChange={handleInputChange}
                  required
                />
              </Grid>
            </Grid>
          </Box>
        );
      case 2: // Collateral Information
        return (
          <Box sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  margin="normal"
                  label="Collateral Description"
                  name="collateral"
                  multiline
                  rows={3}
                  value={formData.collateral}
                  onChange={handleInputChange}
                  required
                  helperText="Describe the collateral in detail (e.g., property deed, vehicle papers)"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  margin="normal"
                  label="Collateral Value (₦)"
                  name="collateralValue"
                  type="number"
                  value={formData.collateralValue}
                  onChange={handleInputChange}
                  InputProps={{
                    startAdornment: <InputAdornment position="start">₦</InputAdornment>,
                  }}
                  required
                  helperText="The value should be at least 120% of the loan amount"
                />
              </Grid>
            </Grid>
          </Box>
        );
      case 3: // Review & Submit
        return (
          <Box sx={{ mt: 2 }}>
            <Typography variant="h6" gutterBottom>Loan Application Summary</Typography>
            <Divider sx={{ mb: 2 }} />
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" color="text.secondary">Customer</Typography>
                <Typography variant="body1">
                  {getCustomerName(formData.customer)}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" color="text.secondary">Branch</Typography>
                <Typography variant="body1">{getBranchName(formData.branch)}</Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" color="text.secondary">Loan Type</Typography>
                <Typography variant="body1">{formData.loanType}</Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" color="text.secondary">Amount</Typography>
                <Typography variant="body1">₦{Number(formData.amount).toLocaleString()}</Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" color="text.secondary">Interest Rate</Typography>
                <Typography variant="body1">{formData.interestRate}%</Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" color="text.secondary">Duration</Typography>
                <Typography variant="body1">{formData.duration} months</Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body2" color="text.secondary">Purpose</Typography>
                <Typography variant="body1">{formData.purpose}</Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body2" color="text.secondary">Collateral</Typography>
                <Typography variant="body1">{formData.collateral}</Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body2" color="text.secondary">Collateral Value</Typography>
                <Typography variant="body1">₦{Number(formData.collateralValue).toLocaleString()}</Typography>
              </Grid>

              {/* Monthly Repayment Calculation */}
              <Grid item xs={12}>
                <Paper sx={{ p: 2, bgcolor: 'primary.light', color: 'primary.contrastText', mt: 2 }}>
                  <Typography variant="h6" gutterBottom>Repayment Information</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <Typography variant="body2">Monthly Repayment</Typography>
                      <Typography variant="h6">
                        ₦{calculateMonthlyPayment(formData.amount, formData.interestRate, formData.duration)}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Typography variant="body2">Total Repayment</Typography>
                      <Typography variant="h6">
                        ₦{calculateTotalRepayment(formData.amount, formData.interestRate, formData.duration)}
                      </Typography>
                    </Grid>
                  </Grid>
                </Paper>
              </Grid>
            </Grid>
          </Box>
        );
      default:
        return 'Unknown step';
    }
  };

  // Calculate monthly payment
  const calculateMonthlyPayment = (principal, rate, duration) => {
    if (!principal || !rate || !duration) return '0';
    
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 100 / 12; // Monthly interest rate
    const n = parseFloat(duration); // Duration in months
    
    const monthlyPayment = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return Math.round(monthlyPayment).toLocaleString();
  };

  // Calculate total repayment
  const calculateTotalRepayment = (principal, rate, duration) => {
    if (!principal || !rate || !duration) return '0';
    
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 100 / 12; // Monthly interest rate
    const n = parseFloat(duration); // Duration in months
    
    const monthlyPayment = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalRepayment = monthlyPayment * n;
    return Math.round(totalRepayment).toLocaleString();
  };

  // Check if form is valid for current step
  const isStepValid = () => {
    switch (activeStep) {
      case 0: // Customer Information
        return formData.customer && formData.branch;
      case 1: // Loan Details
        return (
          formData.loanType &&
          formData.amount &&
          formData.interestRate &&
          formData.duration &&
          formData.purpose
        );
      case 2: // Collateral Information
        return formData.collateral && formData.collateralValue;
      case 3: // Review & Submit
        return true;
      default:
        return false;
    }
  };

  return (
    <Box className="loans-container">
      <Paper elevation={0} sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h4">Loans</Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setOpenAddDialog(true)}
          >
            New Loan Application
          </Button>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={1}
                sx={{ p: 2, bgcolor: 'primary.light', color: 'primary.contrastText' }}
              >
                <Typography variant="h6">Total Loans</Typography>
                <Typography variant="h4">{loanSummary.total}</Typography>
                <Typography variant="body2">
                  ₦{loanSummary.totalAmount.toLocaleString()}
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={1}
                sx={{ p: 2, bgcolor: 'success.light', color: 'success.contrastText' }}
              >
                <Typography variant="h6">Approved</Typography>
                <Typography variant="h4">{loanSummary.approved}</Typography>
                <Typography variant="body2">
                  ₦{loanSummary.approvedAmount.toLocaleString()}
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={1}
                sx={{ p: 2, bgcolor: 'warning.light', color: 'warning.contrastText' }}
              >
                <Typography variant="h6">Pending</Typography>
                <Typography variant="h4">{loanSummary.pending}</Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={1}
                sx={{ p: 2, bgcolor: 'error.light', color: 'error.contrastText' }}
              >
                <Typography variant="h6">Rejected</Typography>
                <Typography variant="h4">{loanSummary.rejected}</Typography>
              </Paper>
            </Grid>
          </Grid>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                placeholder="Search by customer name, phone or loan amount"
                value={searchTerm}
                onChange={handleSearch}
                InputProps={{
                  startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Tabs value={tabValue} onChange={handleTabChange} aria-label="loan tabs">
                <Tab label="All" />
                <Tab label="Pending" />
                <Tab label="Approved" />
                <Tab label="Rejected" />
              </Tabs>
            </Grid>
          </Grid>
        </Box>

        <TableContainer component={Paper} elevation={1}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Customer</TableCell>
                <TableCell>Loan Type</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Duration</TableCell>
                <TableCell>Branch</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredLoans.map((loan) => (
                <TableRow key={loan._id}>
                  <TableCell>{loan.customer.name}</TableCell>
                  <TableCell>{loan.loanType}</TableCell>
                  <TableCell>₦{loan.amount.toLocaleString()}</TableCell>
                  <TableCell>{loan.duration} months</TableCell>
                  <TableCell>{getBranchName(loan.branch)}</TableCell>
                  <TableCell>{getStatusChip(loan.status)}</TableCell>
                  <TableCell>
                    <IconButton color="info" onClick={() => openView(loan)}>
                      <VisibilityIcon />
                    </IconButton>
                    {loan.status === 'pending' && canApproveLoan(loan) && (
                      <IconButton color="success" onClick={() => openApprove(loan)}>
                        <CheckCircleIcon />
                      </IconButton>
                    )}
                    {loan.status === 'pending' && canApproveLoan(loan) && (
                      <IconButton color="error" onClick={() => openReject(loan)}>
                        <CancelIcon />
                      </IconButton>
                    )}
                    {canManageLoan(loan) && loan.status === 'pending' && (
                      <IconButton color="error" onClick={() => openDelete(loan)}>
                        <DeleteIcon />
                      </IconButton>
                    )}
                    {loan.status === 'approved' && (
                      <IconButton color="primary">
                        <ReceiptIcon />
                      </IconButton>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Add Loan Dialog */}
      <Dialog open={openAddDialog} onClose={() => setOpenAddDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>New Loan Application</DialogTitle>
        <DialogContent>
          <Stepper activeStep={activeStep} sx={{ pt: 3, pb: 5 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
          {getStepContent(activeStep)}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenAddDialog(false)}>Cancel</Button>
          {activeStep > 0 && (
            <Button onClick={handleBack}>Back</Button>
          )}
          {activeStep < steps.length - 1 ? (
            <Button
              onClick={handleNext}
              variant="contained"
              disabled={!isStepValid()}
            >
              Next
            </Button>
          ) : (
            <Button
              onClick={handleAddLoan}
              variant="contained"
              color="primary"
              disabled={!isStepValid()}
            >
              Submit Application
            </Button>
          )}
        </DialogActions>
      </Dialog>

      {/* View Loan Dialog */}
      <Dialog open={openViewDialog} onClose={() => setOpenViewDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Loan Details</DialogTitle>
        <DialogContent>
          {currentLoan && (
            <Box sx={{ mt: 2 }}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="h5">{currentLoan.loanType}</Typography>
                    {getStatusChip(currentLoan.status)}
                  </Box>
                  <Divider sx={{ my: 2 }} />
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom>Customer Information</Typography>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Name</Typography>
                    <Typography variant="body1">{currentLoan.customer.name}</Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Phone</Typography>
                    <Typography variant="body1">{currentLoan.customer.phone}</Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Branch</Typography>
                    <Typography variant="body1">{getBranchName(currentLoan.branch)}</Typography>
                  </Box>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom>Loan Information</Typography>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Amount</Typography>
                    <Typography variant="body1">₦{currentLoan.amount.toLocaleString()}</Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Interest Rate</Typography>
                    <Typography variant="body1">{currentLoan.interestRate}%</Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Duration</Typography>
                    <Typography variant="body1">{currentLoan.duration} months</Typography>
                  </Box>
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="h6" gutterBottom>Purpose</Typography>
                  <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
                    <Typography variant="body1">{currentLoan.purpose}</Typography>
                  </Paper>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom>Collateral</Typography>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Description</Typography>
                    <Typography variant="body1">{currentLoan.collateral}</Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Value</Typography>
                    <Typography variant="body1">₦{currentLoan.collateralValue.toLocaleString()}</Typography>
                  </Box>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom>Repayment Information</Typography>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Monthly Payment</Typography>
                    <Typography variant="body1">
                      ₦{calculateMonthlyPayment(currentLoan.amount, currentLoan.interestRate, currentLoan.duration)}
                    </Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Total Repayment</Typography>
                    <Typography variant="body1">
                      ₦{calculateTotalRepayment(currentLoan.amount, currentLoan.interestRate, currentLoan.duration)}
                    </Typography>
                  </Box>
                </Grid>

                {currentLoan.status === 'approved' && (
                  <Grid item xs={12}>
                    <Paper sx={{ p: 2, bgcolor: 'success.light', color: 'success.contrastText' }}>
                      <Typography variant="h6" gutterBottom>Approval Information</Typography>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2">Approved On</Typography>
                        <Typography variant="body1">
                          {new Date(currentLoan.approvedAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </Typography>
                      </Box>
                    </Paper>
                  </Grid>
                )}

                {currentLoan.status === 'rejected' && (
                  <Grid item xs={12}>
                    <Paper sx={{ p: 2, bgcolor: 'error.light', color: 'error.contrastText' }}>
                      <Typography variant="h6" gutterBottom>Rejection Information</Typography>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2">Rejected On</Typography>
                        <Typography variant="body1">
                          {new Date(currentLoan.rejectedAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </Typography>
                      </Box>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2">Reason</Typography>
                        <Typography variant="body1">{currentLoan.rejectionReason}</Typography>
                      </Box>
                    </Paper>
                  </Grid>
                )}

                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">
                    Application Date: {new Date(currentLoan.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          {currentLoan && currentLoan.status === 'approved' && (
            <Button startIcon={<PrintIcon />} color="primary">
              Print Agreement
            </Button>
          )}
          {currentLoan && currentLoan.status === 'pending' && canApproveLoan(currentLoan) && (
            <>
              <Button
                onClick={() => {
                  setOpenViewDialog(false);
                  openReject(currentLoan);
                }}
                color="error"
              >
                Reject
              </Button>
              <Button
                onClick={() => {
                  setOpenViewDialog(false);
                  openApprove(currentLoan);
                }}
                color="success"
              >
                Approve
              </Button>
            </>
          )}
          <Button onClick={() => setOpenViewDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Approve Loan Dialog */}
      <Dialog open={openApproveDialog} onClose={() => setOpenApproveDialog(false)}>
        <DialogTitle>Approve Loan</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to approve this loan application?</Typography>
          {currentLoan && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="body2">
                <strong>Customer:</strong> {currentLoan.customer.name}
              </Typography>
              <Typography variant="body2">
                <strong>Loan Type:</strong> {currentLoan.loanType}
              </Typography>
              <Typography variant="body2">
                <strong>Amount:</strong> ₦{currentLoan.amount.toLocaleString()}
              </Typography>
              <Typography variant="body2">
                <strong>Duration:</strong> {currentLoan.duration} months
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenApproveDialog(false)}>Cancel</Button>
          <Button onClick={handleApproveLoan} variant="contained" color="success">
            Approve
          </Button>
        </DialogActions>
      </Dialog>

      {/* Reject Loan Dialog */}
      <Dialog open={openRejectDialog} onClose={() => setOpenRejectDialog(false)}>
        <DialogTitle>Reject Loan</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to reject this loan application?</Typography>
          {currentLoan && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="body2">
                <strong>Customer:</strong> {currentLoan.customer.name}
              </Typography>
              <Typography variant="body2">
                <strong>Loan Type:</strong> {currentLoan.loanType}
              </Typography>
              <Typography variant="body2">
                <strong>Amount:</strong> ₦{currentLoan.amount.toLocaleString()}
              </Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
                <strong>Duration:</strong> {currentLoan.duration} months
              </Typography>
              <TextField
                fullWidth
                label="Rejection Reason"
                multiline
                rows={3}
                name="rejectionReason"
                required
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenRejectDialog(false)}>Cancel</Button>
          <Button onClick={() => handleRejectLoan('Insufficient collateral')} variant="contained" color="error">
            Reject
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Loan Dialog */}
      <Dialog open={openDeleteDialog} onClose={() => setOpenDeleteDialog(false)}>
        <DialogTitle>Delete Loan Application</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this loan application?</Typography>
          <Typography variant="body2" color="error" sx={{ mt: 1 }}>
            This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDeleteDialog(false)}>Cancel</Button>
          <Button onClick={handleDeleteLoan} variant="contained" color="error">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Loans;