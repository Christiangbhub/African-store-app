import { Box, Button } from "@mui/material";
import { Typography } from "@mui/material";
import { useEffect } from "react";
import { Products } from "./Products.jsx";
import { Link } from "react-router-dom";

function Home({ setSearch }) {
  useEffect(() => {
    setSearch("");
  }, []);
  return (
    <>
      <Box>
        <Typography variant="h3">Welcome to Bima foods</Typography>
        <Typography variant="body">Check out</Typography>

        <Button variant="outlined">
          <Typography component={Link} to={"/products"}>
            Products Page
          </Typography>
        </Button>
      </Box>
    </>
  );
}

export default Home;
