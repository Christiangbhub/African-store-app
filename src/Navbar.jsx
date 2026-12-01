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

export function Navbar({ count, setSearch }) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleUserInput = (event) => {
    setSearch(event.target.value);
  };
  return (
    <>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2, display: { md: "none" } }}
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
                <Typography
                  variant="h6"
                  component={Link}
                  to={"/"}
                  sx={{ flexGrow: 1 }}
                >
                  Home
                </Typography>
              </MenuItem>

              <MenuItem>
                <Typography
                  variant="h6"
                  component={Link}
                  to={"/products"}
                  sx={{ flexGrow: 1 }}
                >
                  Products
                </Typography>
              </MenuItem>
            </Menu>

            <Box sx={{ display: { xs: "none", md: "flex" }, gap: 10 }}>
              <Typography
                variant="h6"
                component={Link}
                to={"/"}
                sx={{ flexGrow: 1 }}
              >
                Home
              </Typography>
              <Typography
                variant="h6"
                component={Link}
                to={"/products"}
                sx={{ flexGrow: 1 }}
              >
                Products
              </Typography>
            </Box>
            <TextField
              onChange={handleUserInput}
              id="userInput"
              label="Search for item"
              type="search"
              variant="filled"
            />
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
