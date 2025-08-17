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
  FormHelperText,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';

const Users = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { users, loading } = useSelector((state) => state.users);
  const { branches } = useSelector((state) => state.branches);

  // State for dialogs
  const [openAddDialog, setOpenAddDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [openViewDialog, setOpenViewDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: '',
    branch: '',
  });
  const [showPassword, setShowPassword] = useState(false);

  // Placeholder data for demonstration
  const usersData = users || [
    {
      _id: '1',
      name: 'Admin User',
      email: 'admin@pottersbank.com',
      role: 'admin',
      branch: null,
      createdAt: '2023-01-10T08:30:00.000Z',
    },
    {
      _id: '2',
      name: 'Igando Manager',
      email: 'manager.igando@pottersbank.com',
      role: 'sub-admin',
      branch: '1',
      createdAt: '2023-01-15T10:30:00.000Z',
    },
    {
      _id: '3',
      name: 'John Doe',
      email: 'john.doe@pottersbank.com',
      role: 'agent',
      branch: '1',
      createdAt: '2023-01-20T14:45:00.000Z',
    },
    {
      _id: '4',
      name: 'Abule-Egba Manager',
      email: 'manager.abule-egba@pottersbank.com',
      role: 'sub-admin',
      branch: '2',
      createdAt: '2023-02-05T09:15:00.000Z',
    },
    {
      _id: '5',
      name: 'Jane Smith',
      email: 'jane.smith@pottersbank.com',
      role: 'agent',
      branch: '2',
      createdAt: '2023-02-10T11:20:00.000Z',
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
    // Fetch users data
    // dispatch(getUsers());
    // dispatch(getBranches());
  }, [dispatch]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAddUser = () => {
    // dispatch(createUser(formData));
    setOpenAddDialog(false);
    setFormData({
      name: '',
      email: '',
      password: '',
      role: '',
      branch: '',
    });
  };

  const handleEditUser = () => {
    // dispatch(updateUser(currentUser._id, formData));
    setOpenEditDialog(false);
  };

  const handleDeleteUser = () => {
    // dispatch(deleteUser(currentUser._id));
    setOpenDeleteDialog(false);
  };

  const openEdit = (user) => {
    setCurrentUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      password: '',
      role: user.role,
      branch: user.branch || '',
    });
    setOpenEditDialog(true);
  };

  const openView = (user) => {
    setCurrentUser(user);
    setOpenViewDialog(true);
  };

  const openDelete = (user) => {
    setCurrentUser(user);
    setOpenDeleteDialog(true);
  };

  const getBranchName = (branchId) => {
    if (!branchId) return 'N/A';
    const branch = branchesData.find((b) => b._id === branchId);
    return branch ? branch.name : 'Unknown';
  };

  const getRoleChipColor = (role) => {
    switch (role) {
      case 'admin':
        return 'error';
      case 'sub-admin':
        return 'primary';
      case 'agent':
        return 'success';
      default:
        return 'default';
    }
  };

  const getRoleLabel = (role) => {
    switch (role) {
      case 'admin':
        return 'Admin';
      case 'sub-admin':
        return 'Branch Manager';
      case 'agent':
        return 'Loan Agent';
      default:
        return role;
    }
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

  // Filter users based on user role and branch
  const filteredUsers = usersData.filter((u) => {
    if (user?.role === 'admin') return true;
    if (user?.role === 'sub-admin') return u.branch === user.branch;
    return false;
  });

  return (
    <Box className="users-container">
      <Paper elevation={0} sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h4">Users</Typography>
          {(user?.role === 'admin' || user?.role === 'sub-admin') && (
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setOpenAddDialog(true)}
            >
              Add User
            </Button>
          )}
        </Box>

        <TableContainer component={Paper} elevation={1}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Branch</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredUsers.map((userData) => (
                <TableRow key={userData._id}>
                  <TableCell>{userData.name}</TableCell>
                  <TableCell>{userData.email}</TableCell>
                  <TableCell>
                    <Chip
                      label={getRoleLabel(userData.role)}
                      color={getRoleChipColor(userData.role)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>{getBranchName(userData.branch)}</TableCell>
                  <TableCell>
                    <IconButton color="info" onClick={() => openView(userData)}>
                      <VisibilityIcon />
                    </IconButton>
                    {((user?.role === 'admin') ||
                      (user?.role === 'sub-admin' && userData.branch === user.branch && userData.role === 'agent')) && (
                      <>
                        <IconButton color="primary" onClick={() => openEdit(userData)}>
                          <EditIcon />
                        </IconButton>
                        <IconButton
                          color="error"
                          onClick={() => openDelete(userData)}
                          disabled={userData._id === user?._id}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Add User Dialog */}
      <Dialog open={openAddDialog} onClose={() => setOpenAddDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add New User</DialogTitle>
        <DialogContent>
          <Box component="form" sx={{ mt: 2 }}>
            <TextField
              fullWidth
              margin="normal"
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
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
            <TextField
              fullWidth
              margin="normal"
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={handleInputChange}
              required
              InputProps={{
                endAdornment: (
                  <Button
                    onClick={() => setShowPassword(!showPassword)}
                    sx={{ position: 'absolute', right: 0 }}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </Button>
                ),
              }}
            />
            <FormControl fullWidth margin="normal" required>
              <InputLabel>Role</InputLabel>
              <Select
                name="role"
                value={formData.role}
                label="Role"
                onChange={handleInputChange}
              >
                {user?.role === 'admin' && (
                  <MenuItem value="admin">Admin</MenuItem>
                )}
                {(user?.role === 'admin' || user?.role === 'sub-admin') && (
                  <MenuItem value="sub-admin">Branch Manager</MenuItem>
                )}
                <MenuItem value="agent">Loan Agent</MenuItem>
              </Select>
            </FormControl>
            {(formData.role === 'sub-admin' || formData.role === 'agent') && (
              <FormControl fullWidth margin="normal" required>
                <InputLabel>Branch</InputLabel>
                <Select
                  name="branch"
                  value={formData.branch}
                  label="Branch"
                  onChange={handleInputChange}
                >
                  {branchesData.map((branch) => (
                    <MenuItem
                      key={branch._id}
                      value={branch._id}
                      disabled={
                        user?.role === 'sub-admin' && branch._id !== user?.branch
                      }
                    >
                      {branch.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenAddDialog(false)}>Cancel</Button>
          <Button
            onClick={handleAddUser}
            variant="contained"
            color="primary"
            disabled={
              !formData.name ||
              !formData.email ||
              !formData.password ||
              !formData.role ||
              ((formData.role === 'sub-admin' || formData.role === 'agent') && !formData.branch)
            }
          >
            Add User
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit User Dialog */}
      <Dialog open={openEditDialog} onClose={() => setOpenEditDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit User</DialogTitle>
        <DialogContent>
          <Box component="form" sx={{ mt: 2 }}>
            <TextField
              fullWidth
              margin="normal"
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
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
            <TextField
              fullWidth
              margin="normal"
              label="Password (leave blank to keep current)"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={handleInputChange}
              InputProps={{
                endAdornment: (
                  <Button
                    onClick={() => setShowPassword(!showPassword)}
                    sx={{ position: 'absolute', right: 0 }}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </Button>
                ),
              }}
            />
            <FormControl fullWidth margin="normal" required>
              <InputLabel>Role</InputLabel>
              <Select
                name="role"
                value={formData.role}
                label="Role"
                onChange={handleInputChange}
                disabled={currentUser?._id === user?._id}
              >
                {user?.role === 'admin' && (
                  <MenuItem value="admin">Admin</MenuItem>
                )}
                {(user?.role === 'admin' || user?.role === 'sub-admin') && (
                  <MenuItem value="sub-admin">Branch Manager</MenuItem>
                )}
                <MenuItem value="agent">Loan Agent</MenuItem>
              </Select>
            </FormControl>
            {(formData.role === 'sub-admin' || formData.role === 'agent') && (
              <FormControl fullWidth margin="normal" required>
                <InputLabel>Branch</InputLabel>
                <Select
                  name="branch"
                  value={formData.branch}
                  label="Branch"
                  onChange={handleInputChange}
                  disabled={currentUser?._id === user?._id}
                >
                  {branchesData.map((branch) => (
                    <MenuItem
                      key={branch._id}
                      value={branch._id}
                      disabled={
                        user?.role === 'sub-admin' && branch._id !== user?.branch
                      }
                    >
                      {branch.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEditDialog(false)}>Cancel</Button>
          <Button
            onClick={handleEditUser}
            variant="contained"
            color="primary"
            disabled={
              !formData.name ||
              !formData.email ||
              !formData.role ||
              ((formData.role === 'sub-admin' || formData.role === 'agent') && !formData.branch)
            }
          >
            Update User
          </Button>
        </DialogActions>
      </Dialog>

      {/* View User Dialog */}
      <Dialog open={openViewDialog} onClose={() => setOpenViewDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>User Details</DialogTitle>
        <DialogContent>
          {currentUser && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="h6">{currentUser.name}</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                <Chip
                  label={getRoleLabel(currentUser.role)}
                  color={getRoleChipColor(currentUser.role)}
                  size="small"
                  sx={{ mr: 1 }}
                />
                <Typography variant="body2" color="text.secondary">
                  {getBranchName(currentUser.branch)}
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ mt: 2 }}>
                <strong>Email:</strong> {currentUser.email}
              </Typography>
              <Typography variant="body1">
                <strong>Created:</strong>{' '}
                {new Date(currentUser.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenViewDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Delete User Dialog */}
      <Dialog open={openDeleteDialog} onClose={() => setOpenDeleteDialog(false)}>
        <DialogTitle>Delete User</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete {currentUser?.name}?</Typography>
          <Typography variant="body2" color="error" sx={{ mt: 1 }}>
            This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDeleteDialog(false)}>Cancel</Button>
          <Button onClick={handleDeleteUser} variant="contained" color="error">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Users;