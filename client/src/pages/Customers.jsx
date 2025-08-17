import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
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
  Avatar,
  Badge,
  Tabs,
  Tab,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VerifiedIcon from '@mui/icons-material/Verified';
import CancelIcon from '@mui/icons-material/Cancel';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import SearchIcon from '@mui/icons-material/Search';

const Customers = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { customers, loading } = useSelector((state) => state.customers);
  const { branches } = useSelector((state) => state.branches);

  // State for dialogs
  const [openAddDialog, setOpenAddDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [openViewDialog, setOpenViewDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [openVerifyDialog, setOpenVerifyDialog] = useState(false);
  const [currentCustomer, setCurrentCustomer] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [tabValue, setTabValue] = useState(0);
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    idType: '',
    idNumber: '',
    branch: user?.branch || '',
    photo: null,
    idImage: null,
  });

  // Placeholder data for demonstration
  const customersData = customers || [
    {
      _id: '1',
      name: 'Adeola Johnson',
      email: 'adeola.johnson@example.com',
      phone: '08012345678',
      address: '123 Igando Road',
      city: 'Igando',
      state: 'Lagos',
      idType: 'NIN',
      idNumber: '12345678901',
      branch: '1',
      isVerified: true,
      createdAt: '2023-01-15T10:30:00.000Z',
      createdBy: '3',
    },
    {
      _id: '2',
      name: 'Chinedu Okonkwo',
      email: 'chinedu.okonkwo@example.com',
      phone: '08098765432',
      address: '456 Abule-Egba Road',
      city: 'Abule-Egba',
      state: 'Lagos',
      idType: 'Voters Card',
      idNumber: 'VC9876543210',
      branch: '2',
      isVerified: true,
      createdAt: '2023-02-20T14:45:00.000Z',
      createdBy: '5',
    },
    {
      _id: '3',
      name: 'Funke Adebayo',
      email: 'funke.adebayo@example.com',
      phone: '07012345678',
      address: '789 Igando Street',
      city: 'Igando',
      state: 'Lagos',
      idType: 'Drivers License',
      idNumber: 'DL123456789',
      branch: '1',
      isVerified: false,
      createdAt: '2023-03-10T09:15:00.000Z',
      createdBy: '3',
    },
    {
      _id: '4',
      name: 'Emeka Nwosu',
      email: 'emeka.nwosu@example.com',
      phone: '09087654321',
      address: '321 Abule-Egba Avenue',
      city: 'Abule-Egba',
      state: 'Lagos',
      idType: 'International Passport',
      idNumber: 'A12345678',
      branch: '2',
      isVerified: false,
      createdAt: '2023-03-25T11:20:00.000Z',
      createdBy: '5',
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

  useEffect(() => {
    // Fetch customers data
    // dispatch(getCustomers());
    // dispatch(getBranches());
  }, [dispatch]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (files && files[0]) {
      setFormData({ ...formData, [name]: files[0] });
    }
  };

  const handleAddCustomer = () => {
    // Create FormData object for file uploads
    const customerData = new FormData();
    for (const key in formData) {
      customerData.append(key, formData[key]);
    }
    // dispatch(createCustomer(customerData));
    setOpenAddDialog(false);
    resetForm();
  };

  const handleEditCustomer = () => {
    // Create FormData object for file uploads
    const customerData = new FormData();
    for (const key in formData) {
      if (formData[key] !== null) {
        customerData.append(key, formData[key]);
      }
    }
    // dispatch(updateCustomer(currentCustomer._id, customerData));
    setOpenEditDialog(false);
  };

  const handleVerifyCustomer = () => {
    // dispatch(verifyCustomer(currentCustomer._id));
    setOpenVerifyDialog(false);
  };

  const handleDeleteCustomer = () => {
    // dispatch(deleteCustomer(currentCustomer._id));
    setOpenDeleteDialog(false);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      idType: '',
      idNumber: '',
      branch: user?.branch || '',
      photo: null,
      idImage: null,
    });
  };

  const openEdit = (customer) => {
    setCurrentCustomer(customer);
    setFormData({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      address: customer.address,
      city: customer.city,
      state: customer.state,
      idType: customer.idType,
      idNumber: customer.idNumber,
      branch: customer.branch,
      photo: null,
      idImage: null,
    });
    setOpenEditDialog(true);
  };

  const openView = (customer) => {
    setCurrentCustomer(customer);
    setOpenViewDialog(true);
  };

  const openVerify = (customer) => {
    setCurrentCustomer(customer);
    setOpenVerifyDialog(true);
  };

  const openDelete = (customer) => {
    setCurrentCustomer(customer);
    setOpenDeleteDialog(true);
  };

  const getBranchName = (branchId) => {
    if (!branchId) return 'N/A';
    const branch = branchesData.find((b) => b._id === branchId);
    return branch ? branch.name : 'Unknown';
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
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

  // Filter customers based on user role and branch
  const filteredCustomers = customersData.filter((c) => {
    // Filter by role and branch
    if (user?.role === 'admin') return true;
    if (user?.role === 'sub-admin' || user?.role === 'agent') {
      return c.branch === user.branch;
    }
    return false;
  }).filter((c) => {
    // Filter by search term
    if (!searchTerm) return true;
    const searchLower = searchTerm.toLowerCase();
    return (
      c.name.toLowerCase().includes(searchLower) ||
      c.email.toLowerCase().includes(searchLower) ||
      c.phone.includes(searchTerm) ||
      c.idNumber.includes(searchTerm)
    );
  }).filter((c) => {
    // Filter by tab selection
    if (tabValue === 0) return true; // All customers
    if (tabValue === 1) return c.isVerified; // Verified customers
    if (tabValue === 2) return !c.isVerified; // Unverified customers
    return true;
  });

  return (
    <Box className="customers-container">
      <Paper elevation={0} sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h4">Customers</Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setOpenAddDialog(true)}
          >
            Add Customer
          </Button>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                placeholder="Search by name, email, phone or ID number"
                value={searchTerm}
                onChange={handleSearch}
                InputProps={{
                  startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Tabs value={tabValue} onChange={handleTabChange} aria-label="customer tabs">
                <Tab label="All" />
                <Tab label="Verified" />
                <Tab label="Unverified" />
              </Tabs>
            </Grid>
          </Grid>
        </Box>

        <TableContainer component={Paper} elevation={1}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>ID Type</TableCell>
                <TableCell>ID Number</TableCell>
                <TableCell>Branch</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredCustomers.map((customer) => (
                <TableRow key={customer._id}>
                  <TableCell>{customer.name}</TableCell>
                  <TableCell>{customer.phone}</TableCell>
                  <TableCell>{customer.idType}</TableCell>
                  <TableCell>{customer.idNumber}</TableCell>
                  <TableCell>{getBranchName(customer.branch)}</TableCell>
                  <TableCell>
                    {customer.isVerified ? (
                      <Chip
                        icon={<VerifiedIcon />}
                        label="Verified"
                        color="success"
                        size="small"
                      />
                    ) : (
                      <Chip
                        icon={<CancelIcon />}
                        label="Unverified"
                        color="warning"
                        size="small"
                      />
                    )}
                  </TableCell>
                  <TableCell>
                    <IconButton color="info" onClick={() => openView(customer)}>
                      <VisibilityIcon />
                    </IconButton>
                    <IconButton color="primary" onClick={() => openEdit(customer)}>
                      <EditIcon />
                    </IconButton>
                    {!customer.isVerified && (
                      <IconButton color="success" onClick={() => openVerify(customer)}>
                        <VerifiedIcon />
                      </IconButton>
                    )}
                    <IconButton color="error" onClick={() => openDelete(customer)}>
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Add Customer Dialog */}
      <Dialog open={openAddDialog} onClose={() => setOpenAddDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Add New Customer</DialogTitle>
        <DialogContent>
          <Box component="form" sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  margin="normal"
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  margin="normal"
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  margin="normal"
                  label="Phone Number"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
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
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  margin="normal"
                  label="Address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  margin="normal"
                  label="City"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  margin="normal"
                  label="State"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  required
                />
              </Grid>

              <Grid item xs={12}>
                <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
                  Identification Details
                </Typography>
                <Divider sx={{ mb: 2 }} />
              </Grid>

              <Grid item xs={12} md={6}>
                <FormControl fullWidth margin="normal" required>
                  <InputLabel>ID Type</InputLabel>
                  <Select
                    name="idType"
                    value={formData.idType}
                    label="ID Type"
                    onChange={handleInputChange}
                  >
                    <MenuItem value="NIN">National ID (NIN)</MenuItem>
                    <MenuItem value="Drivers License">Driver's License</MenuItem>
                    <MenuItem value="Voters Card">Voter's Card</MenuItem>
                    <MenuItem value="International Passport">International Passport</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  margin="normal"
                  label="ID Number"
                  name="idNumber"
                  value={formData.idNumber}
                  onChange={handleInputChange}
                  required
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <Typography variant="body2" gutterBottom>Customer Photo</Typography>
                <Button
                  variant="outlined"
                  component="label"
                  startIcon={<PhotoCameraIcon />}
                  fullWidth
                  sx={{ mt: 1, height: '56px' }}
                >
                  {formData.photo ? 'Change Photo' : 'Upload Photo'}
                  <input
                    type="file"
                    name="photo"
                    accept="image/*"
                    hidden
                    onChange={handleFileChange}
                  />
                </Button>
                {formData.photo && (
                  <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                    Selected: {formData.photo.name}
                  </Typography>
                )}
              </Grid>

              <Grid item xs={12} md={6}>
                <Typography variant="body2" gutterBottom>ID Document</Typography>
                <Button
                  variant="outlined"
                  component="label"
                  startIcon={<PhotoCameraIcon />}
                  fullWidth
                  sx={{ mt: 1, height: '56px' }}
                >
                  {formData.idImage ? 'Change ID Image' : 'Upload ID Image'}
                  <input
                    type="file"
                    name="idImage"
                    accept="image/*"
                    hidden
                    onChange={handleFileChange}
                  />
                </Button>
                {formData.idImage && (
                  <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                    Selected: {formData.idImage.name}
                  </Typography>
                )}
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenAddDialog(false)}>Cancel</Button>
          <Button
            onClick={handleAddCustomer}
            variant="contained"
            color="primary"
            disabled={
              !formData.name ||
              !formData.phone ||
              !formData.address ||
              !formData.city ||
              !formData.state ||
              !formData.idType ||
              !formData.idNumber ||
              !formData.branch ||
              !formData.photo ||
              !formData.idImage
            }
          >
            Add Customer
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Customer Dialog */}
      <Dialog open={openEditDialog} onClose={() => setOpenEditDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Edit Customer</DialogTitle>
        <DialogContent>
          <Box component="form" sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  margin="normal"
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  margin="normal"
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  margin="normal"
                  label="Phone Number"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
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
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  margin="normal"
                  label="Address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  margin="normal"
                  label="City"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  margin="normal"
                  label="State"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  required
                />
              </Grid>

              <Grid item xs={12}>
                <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
                  Identification Details
                </Typography>
                <Divider sx={{ mb: 2 }} />
              </Grid>

              <Grid item xs={12} md={6}>
                <FormControl fullWidth margin="normal" required>
                  <InputLabel>ID Type</InputLabel>
                  <Select
                    name="idType"
                    value={formData.idType}
                    label="ID Type"
                    onChange={handleInputChange}
                  >
                    <MenuItem value="NIN">National ID (NIN)</MenuItem>
                    <MenuItem value="Drivers License">Driver's License</MenuItem>
                    <MenuItem value="Voters Card">Voter's Card</MenuItem>
                    <MenuItem value="International Passport">International Passport</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  margin="normal"
                  label="ID Number"
                  name="idNumber"
                  value={formData.idNumber}
                  onChange={handleInputChange}
                  required
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <Typography variant="body2" gutterBottom>Update Customer Photo (Optional)</Typography>
                <Button
                  variant="outlined"
                  component="label"
                  startIcon={<PhotoCameraIcon />}
                  fullWidth
                  sx={{ mt: 1, height: '56px' }}
                >
                  {formData.photo ? 'Change Photo' : 'Upload New Photo'}
                  <input
                    type="file"
                    name="photo"
                    accept="image/*"
                    hidden
                    onChange={handleFileChange}
                  />
                </Button>
                {formData.photo && (
                  <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                    Selected: {formData.photo.name}
                  </Typography>
                )}
              </Grid>

              <Grid item xs={12} md={6}>
                <Typography variant="body2" gutterBottom>Update ID Document (Optional)</Typography>
                <Button
                  variant="outlined"
                  component="label"
                  startIcon={<PhotoCameraIcon />}
                  fullWidth
                  sx={{ mt: 1, height: '56px' }}
                >
                  {formData.idImage ? 'Change ID Image' : 'Upload New ID Image'}
                  <input
                    type="file"
                    name="idImage"
                    accept="image/*"
                    hidden
                    onChange={handleFileChange}
                  />
                </Button>
                {formData.idImage && (
                  <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                    Selected: {formData.idImage.name}
                  </Typography>
                )}
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEditDialog(false)}>Cancel</Button>
          <Button
            onClick={handleEditCustomer}
            variant="contained"
            color="primary"
            disabled={
              !formData.name ||
              !formData.phone ||
              !formData.address ||
              !formData.city ||
              !formData.state ||
              !formData.idType ||
              !formData.idNumber ||
              !formData.branch
            }
          >
            Update Customer
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Customer Dialog */}
      <Dialog open={openViewDialog} onClose={() => setOpenViewDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Customer Details</DialogTitle>
        <DialogContent>
          {currentCustomer && (
            <Box sx={{ mt: 2 }}>
              <Grid container spacing={3}>
                <Grid item xs={12} md={4} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <Badge
                    overlap="circular"
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                    badgeContent={
                      currentCustomer.isVerified ? (
                        <VerifiedIcon color="success" />
                      ) : (
                        <CancelIcon color="warning" />
                      )
                    }
                  >
                    <Avatar
                      sx={{ width: 120, height: 120, mb: 2 }}
                      alt={currentCustomer.name}
                      src="/placeholder-avatar.jpg"
                    />
                  </Badge>
                  <Typography variant="h6" align="center">
                    {currentCustomer.name}
                  </Typography>
                  <Chip
                    label={currentCustomer.isVerified ? 'Verified' : 'Unverified'}
                    color={currentCustomer.isVerified ? 'success' : 'warning'}
                    sx={{ mt: 1 }}
                  />
                  <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 1 }}>
                    Customer ID: {currentCustomer._id}
                  </Typography>
                </Grid>

                <Grid item xs={12} md={8}>
                  <Typography variant="h6" gutterBottom>Contact Information</Typography>
                  <Divider sx={{ mb: 2 }} />
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="body2" color="text.secondary">Email</Typography>
                      <Typography variant="body1">{currentCustomer.email}</Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="body2" color="text.secondary">Phone</Typography>
                      <Typography variant="body1">{currentCustomer.phone}</Typography>
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant="body2" color="text.secondary">Address</Typography>
                      <Typography variant="body1">
                        {currentCustomer.address}, {currentCustomer.city}, {currentCustomer.state}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="body2" color="text.secondary">Branch</Typography>
                      <Typography variant="body1">{getBranchName(currentCustomer.branch)}</Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="body2" color="text.secondary">Created On</Typography>
                      <Typography variant="body1">
                        {new Date(currentCustomer.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </Typography>
                    </Grid>
                  </Grid>

                  <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>Identification</Typography>
                  <Divider sx={{ mb: 2 }} />
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="body2" color="text.secondary">ID Type</Typography>
                      <Typography variant="body1">{currentCustomer.idType}</Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="body2" color="text.secondary">ID Number</Typography>
                      <Typography variant="body1">{currentCustomer.idNumber}</Typography>
                    </Grid>
                  </Grid>

                  {/* Placeholder for ID image */}
                  <Box sx={{ mt: 2, border: '1px dashed #ccc', p: 2, borderRadius: 1 }}>
                    <Typography variant="body2" color="text.secondary" align="center">
                      ID Document Image Preview
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          {currentCustomer && !currentCustomer.isVerified && (
            <Button onClick={() => {
              setOpenViewDialog(false);
              openVerify(currentCustomer);
            }} color="success">
              Verify Customer
            </Button>
          )}
          <Button onClick={() => setOpenViewDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Verify Customer Dialog */}
      <Dialog open={openVerifyDialog} onClose={() => setOpenVerifyDialog(false)}>
        <DialogTitle>Verify Customer</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to verify {currentCustomer?.name}?</Typography>
          <Typography variant="body2" sx={{ mt: 1 }}>
            By verifying this customer, you confirm that their identity has been checked and validated.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenVerifyDialog(false)}>Cancel</Button>
          <Button onClick={handleVerifyCustomer} variant="contained" color="success">
            Verify
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Customer Dialog */}
      <Dialog open={openDeleteDialog} onClose={() => setOpenDeleteDialog(false)}>
        <DialogTitle>Delete Customer</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete {currentCustomer?.name}?</Typography>
          <Typography variant="body2" color="error" sx={{ mt: 1 }}>
            This action cannot be undone. All associated data will be permanently removed.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDeleteDialog(false)}>Cancel</Button>
          <Button onClick={handleDeleteCustomer} variant="contained" color="error">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Customers;