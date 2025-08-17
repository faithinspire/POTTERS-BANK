import { useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Box,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import BusinessIcon from '@mui/icons-material/Business';
import PeopleIcon from '@mui/icons-material/People';
import PersonIcon from '@mui/icons-material/Person';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import PaymentsIcon from '@mui/icons-material/Payments';
import BarChartIcon from '@mui/icons-material/BarChart';

const drawerWidth = 240;

const Sidebar = ({ open, toggleDrawer }) => {
  const { user } = useSelector((state) => state.auth);
  const isAdmin = user?.role === 'admin';
  const isSubAdmin = user?.role === 'sub-admin';

  const menuItems = [
    {
      text: 'Dashboard',
      icon: <DashboardIcon />,
      path: '/dashboard',
      roles: ['admin', 'sub-admin', 'agent'],
    },
    {
      text: 'Branches',
      icon: <BusinessIcon />,
      path: '/branches',
      roles: ['admin', 'sub-admin'],
    },
    {
      text: 'Users',
      icon: <PeopleIcon />,
      path: '/users',
      roles: ['admin', 'sub-admin'],
    },
    {
      text: 'Customers',
      icon: <PersonIcon />,
      path: '/customers',
      roles: ['admin', 'sub-admin', 'agent'],
    },
    {
      text: 'Loans',
      icon: <MonetizationOnIcon />,
      path: '/loans',
      roles: ['admin', 'sub-admin', 'agent'],
    },
    {
      text: 'Payments',
      icon: <PaymentsIcon />,
      path: '/payments',
      roles: ['admin', 'sub-admin', 'agent'],
    },
    {
      text: 'Reports',
      icon: <BarChartIcon />,
      path: '/reports',
      roles: ['admin', 'sub-admin'],
    },
  ];

  return (
    <Drawer
      variant="permanent"
      open={open}
      sx={{
        width: open ? drawerWidth : 64,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: open ? drawerWidth : 64,
          boxSizing: 'border-box',
          whiteSpace: 'nowrap',
          overflowX: 'hidden',
          transition: (theme) =>
            theme.transitions.create('width', {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.enteringScreen,
            }),
          ...(open
            ? {
                width: drawerWidth,
              }
            : {
                width: 64,
              }),
        },
      }}
    >
      <Box sx={{ height: 64 }} />
      <Divider />
      <List>
        {menuItems.map(
          (item) =>
            item.roles.includes(user?.role) && (
              <ListItem key={item.text} disablePadding>
                <ListItemButton
                  component={NavLink}
                  to={item.path}
                  sx={{
                    minHeight: 48,
                    justifyContent: open ? 'initial' : 'center',
                    px: 2.5,
                    '&.active': {
                      backgroundColor: 'rgba(0, 0, 0, 0.08)',
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      mr: open ? 3 : 'auto',
                      justifyContent: 'center',
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.text}
                    sx={{ opacity: open ? 1 : 0 }}
                  />
                </ListItemButton>
              </ListItem>
            )
        )}
      </List>
    </Drawer>
  );
};

export default Sidebar;