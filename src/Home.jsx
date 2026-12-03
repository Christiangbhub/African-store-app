import { Box, Button } from "@mui/material";
import { Typography } from "@mui/material";
import { useEffect } from "react";

function Home({ setSearch }) {
  useEffect(() => {
    setSearch("");
  }, []);
  return (
    <>
      <Box>
        <Typography variant="h3">Welcome to Bima foods</Typography>
      </Box>
    </>
  );
}

export default Home;
