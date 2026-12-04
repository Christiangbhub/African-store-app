import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { FormControl } from "@mui/material";
import Typography from "@mui/material/Typography";

import Button from "@mui/material/Button";
import Card from "@mui/material/Card";

function Login() {
  return (
    <>
      <p>Login</p>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",

          height: "50vh",
          mx: "auto",
          p: "10px",
        }}
        component="form"
        autoComplete="on"
      >
        <Card sx={{ flex: { xs: "1 0 0", md: "35rem 0 0", p: 3 } }}>
          <Typography variant="h5" sx={{ textAlign: "center" }}>
            Login with your Email and Password
          </Typography>
          <FormControl sx={{ width: "100%" }}>
            <TextField
              id="standard-basic"
              label="Email"
              variant="standard"
              name="email"
              sx={{ flex: "1 0 0", my: 1 }}
            />
            <TextField
              id="standard-password-input"
              label="Password"
              type="password"
              variant="standard"
              name="password"
              sx={{ my: 1 }}
            />
            <Button type="submit" variant="contained">
              Login
            </Button>
          </FormControl>
        </Card>
      </Box>
    </>
  );
}

export default Login;
