import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';
import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import LanguageIcon from '@mui/icons-material/Language';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import UdemyLogo from '../../assets/logo-udemy.svg';


const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginLeft: 0,
  width: '100%',
  flexGrow: 1, 
  marginRight: theme.spacing(2), 
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(2),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  width: '100%',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%', // Ensure input takes full width of the Search container
  },
}));

export default function Navbar() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
            {/* Logo */}
            <img src={UdemyLogo} alt="Udemy Logo" style={{ height: '35px', marginRight: '15px' }} />

            <Typography variant="subtitle2" component="div" sx={{ mr: 2, cursor: 'pointer' }}>
               Explore
            </Typography>
            
            <Search>
                <SearchIconWrapper>
                  <SearchIcon />
                </SearchIconWrapper>
                <StyledInputBase
                  placeholder="Search…"
                  inputProps={{ 'aria-label': 'search' }}
                />
            </Search>
            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}>
                <Typography variant="body2" component="div" sx={{ mx: 1.5, cursor: 'pointer' }}>
                    Udemy Business
                </Typography>
                <Typography variant="body2" component="div" sx={{ mx: 1.5, cursor: 'pointer' }}>
                    Teach on Udemy
                </Typography>
            </Box>

            <IconButton color="inherit">
                <ShoppingCartIcon />
            </IconButton>

            <Box sx={{ display: { xs: 'none', sm: 'flex' } }}>
                <Button color="inherit" sx={{ textTransform: 'none' }}>Log in</Button>
                <Button color="inherit" sx={{ textTransform: 'none' }}>Sign up</Button>
            </Box>

            <IconButton color="inherit">
              <LanguageIcon />
            </IconButton>

        </Toolbar>
      </AppBar>
    </Box>
  );
}