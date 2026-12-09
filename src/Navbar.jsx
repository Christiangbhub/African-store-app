import { Link } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Badge from "@mui/material/Badge";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import * as React from "react";
import TextField from "@mui/material/TextField";
import { styled, alpha } from "@mui/material/styles";
import SearchIcon from "@mui/icons-material/Search";
import InputBase from "@mui/material/InputBase";
import { useNavigate } from "react-router-dom";

//search bar
const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginLeft: 0,
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(1),
    width: "auto",
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  width: "100%",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    [theme.breakpoints.up("sm")]: {
      width: "12ch",
      "&:focus": {
        width: "20ch",
      },
    },
  },
}));
export function Navbar({ count, setSearch, search, logout }) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const navigate = useNavigate();
  const handleUserInput = (event) => {
    setSearch(event.target.value);
    navigate("/products");
  };
  const clear = (e) => (e.target.value = "");

  return (
    <>
      <Box>
        {/* dropdown menu */}
        <AppBar position="static">
          <Toolbar sx={{ gap: { xs: 1, md: 5 } }}>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ display: { md: "none" } }}
              onClick={handleClick}
            >
              <MenuIcon sx={{ display: { md: "none" } }} />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              aria-haspopup="true"
              aria-expanded={open}
              open={open}
              onClose={handleClose}
              disableScrollLock={true}
            >
              <MenuItem onClick={handleClose}>
                <Typography variant="h6" component={Link} to={"/"}>
                  Home
                </Typography>
              </MenuItem>

              <MenuItem>
                <Typography variant="h6" component={Link} to={"/products"}>
                  Products
                </Typography>
              </MenuItem>
              <MenuItem>
                <Typography variant="h6" component={Link} to={"/login"}>
                  Login
                </Typography>
              </MenuItem>
              <MenuItem>
                <Typography variant="h6" component={Link} to={"/register"}>
                  Register
                </Typography>
              </MenuItem>
              <MenuItem>
                <Typography variant="h6" onClick={() => logout()}>
                  Logout
                </Typography>
              </MenuItem>
            </Menu>
            <Typography
              variant="h6"
              component={Link}
              to={"/"}
              sx={{
                display: { xs: "none", md: "flex" },
                mx: 1,
                fontWeight: "bold",
              }}
            >
              BIMA FOODS
            </Typography>
            <Typography
              variant="h6"
              component={Link}
              to={"/products"}
              sx={{ display: { xs: "none", md: "flex" } }}
            >
              Products
            </Typography>
            <Search sx={{ flex: "1 0 0" }}>
              <SearchIconWrapper>
                <SearchIcon />
              </SearchIconWrapper>
              <StyledInputBase
                placeholder="Search…"
                inputProps={{ "aria-label": "search" }}
                value={search}
                onChange={(e) => handleUserInput(e)}
              />
            </Search>
            <Typography
              variant="h6"
              component={Link}
              to={"/login"}
              sx={{ display: { xs: "none", md: "flex" } }}
            >
              Login
            </Typography>
            <Typography
              variant="h6"
              sx={{ display: { xs: "none", md: "flex" } }}
            >
              Logout
            </Typography>
            <Typography
              component={Link}
              to={"/register"}
              variant="h6"
              sx={{ display: { xs: "none", md: "flex" } }}
            >
              Register
            </Typography>
            <IconButton aria-label="cart-icon count">
              <Badge
                component={Link}
                to="/cart"
                badgeContent={count}
                color="secondary"
              >
                <ShoppingCartIcon />
              </Badge>
            </IconButton>
          </Toolbar>
        </AppBar>
      </Box>
    </>
  );
}
