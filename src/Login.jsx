import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { FormControl } from "@mui/material";
import Typography from "@mui/material/Typography";
import { auth } from "./backend/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import * as React from "react";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Input from "@mui/material/Input";
import FilledInput from "@mui/material/FilledInput";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import FormHelperText from "@mui/material/FormHelperText";
import MenuItem from "@mui/material/MenuItem";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import InfoOutlined from "@mui/icons-material/InfoOutlined";

function Login({ loginStatus }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const filledPasswordId = React.useId();

  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const handleMouseUpPassword = (event) => {
    event.preventDefault();
  };

  // An endAdornment coexists with the Select's chevron without overlapping it.
  const infoEndAdornment = (
    <InputAdornment position="end">
      <InfoOutlined />
    </InputAdornment>
  );

  const infoStartAdornment = (
    <InputAdornment position="start">
      <InfoOutlined />
    </InputAdornment>
  );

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
          height: "80vh",
          mx: "auto",
          p: 2,
        }}
        component="form"
        autoComplete="on"
      >
        <Card sx={{ flex: { xs: "1 0 0", md: "35rem 0 0" }, p: 5 }}>
          <Typography variant="h5" sx={{ textAlign: "center" }}>
            Sign In
          </Typography>

          <FormControl fullWidth={true}>
            <TextField
              required={true}
              id="filled-basic"
              label="Email"
              variant="filled"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              name="email"
              sx={{ flex: "1 0 0", my: 1 }}
            />
          </FormControl>

          <div>
            <FormControl fullWidth={true} sx={{ my: 1 }}>
              <InputLabel htmlFor={`${filledPasswordId}-input`}>
                Password
              </InputLabel>
              <FilledInput
                required={true}
                placeholder="password"
                name="password"
                id={`${filledPasswordId}-input`}
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                endAdornment={
                  <InputAdornment position="end">
                    <IconButton
                      aria-label={
                        showPassword
                          ? "hide the password"
                          : "display the password"
                      }
                      onClick={handleClickShowPassword}
                      onMouseDown={handleMouseDownPassword}
                      onMouseUp={handleMouseUpPassword}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                }
              />
            </FormControl>
            <p>{errorMessage}</p>{" "}
          </div>

          <Button fullWidth={true} type="submit" variant="contained">
            Login
          </Button>
        </Card>
      </Box>
    </>
  );
}

export default Login;
