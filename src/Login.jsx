import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { FormControl } from "@mui/material";
import Typography from "@mui/material/Typography";
import { auth } from "./backend/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Login({ loginStatus }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  function formHandler(e) {
    e.preventDefault();
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed in
        const user = userCredential.user;
        navigate("/checkout");
      })
      .catch((error) => {
        console.log(error.message);
        setPassword("");
        setErrorMessage("Invalid email or password. Try again!");
      });
  }
  console.log("login status", loginStatus);

  return !loginStatus ? (
    <>
      <p>user is alreadly logged in</p>
    </>
  ) : (
    <>
      <p>Login</p>

      <Box
        onSubmit={(e) => formHandler(e)}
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              name="email"
              sx={{ flex: "1 0 0", my: 1 }}
            />
            <TextField
              id="standard-password-input"
              label="Password"
              type="password"
              value={password}
              variant="standard"
              name="password"
              onChange={(e) => setPassword(e.target.value)}
              sx={{ my: 1 }}
            />
            <Typography
              color="warning"
              sx={{ fontWeight: "bold" }}
              variant="caption"
            >
              {errorMessage}
            </Typography>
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
