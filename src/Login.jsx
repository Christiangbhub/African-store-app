import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { FormControl } from "@mui/material";
import FormLabel from "@mui/material/FormLabel";
import Button from "@mui/material/Button";

function Login() {
  return (
    <>
      <p>Login</p>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          maxWidth: "50rem",
          height: "50vh",
          mx: "auto",
          p: "10px",
        }}
        component="form"
        autoComplete="on"
      >
        <FormControl sx={{ width: "100%" }}>
          <TextField
            id="standard-basic"
            label="Email"
            variant="standard"
            name="email"
            sx={{ flex: "1 0 0" }}
          />
          <TextField
            id="standard-password-input"
            label="Password"
            type="password"
            variant="standard"
            name="password"
          />
          <Button type="submit" variant="contained">
            Login
          </Button>
        </FormControl>
      </Box>
    </>
  );
}

export default Login;
