import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { CardContent, FormControl, CardActions } from "@mui/material";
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
import { useForm } from "react-hook-form";

function Login({ loginStatus }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const filledPasswordId = React.useId();

  //form validation
  const {
    register,
    handleSubmit,
    resetField,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const onSubmit = (data) => {
    signInWithEmailAndPassword(auth, data.email, data.password)
      .then((userCredential) => {
        // Signed in
        const user = userCredential.user;
        navigate("/checkout");
      })
      .catch((error) => {
        console.log(error.message);
        setPassword("");
        resetField("password");
        setErrorMessage("Invalid email or password. Try again!");
      });
  };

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

  return !loginStatus ? (
    <>
      <p>user is alreadly logged in</p>
    </>
  ) : (
    <>
      <p>Login</p>

      <Box
        onSubmit={handleSubmit(onSubmit)}
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "50vh",
        }}
        component="form"
        autoComplete="off"
      >
        <Card>
          <Typography variant="h5" sx={{ textAlign: "center" }}>
            Sign In
          </Typography>

          <CardContent>
            <FormControl fullWidth>
              <TextField
                error={errors.email ? true : false}
                id="filled-basic"
                label="Email"
                variant="filled"
                value={email}
                // onChange={(e) => setEmail(e.target.value)}
                name="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Za-z0-9]+@[A-Za-z]+\.[A-Za-z]{2,}$/,
                    message: "Invalid email",
                  },
                  onChange: (e) => setEmail(e.target.value),
                })}
                helperText={errors.email?.message}
              />
            </FormControl>
            <FormControl fullWidth sx={{ my: 1 }}>
              <InputLabel htmlFor={`${filledPasswordId}-input`}>
                Password
              </InputLabel>
              <FilledInput
                error={errors.password ? true : false}
                placeholder="password"
                name="password"
                id={`${filledPasswordId}-input`}
                type={showPassword ? "text" : "password"}
                value={password}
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
                {...register(
                  "password",

                  {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password cannot be less than 6 characters",
                    },
                    onChange: (e) => setPassword(e.target.value),
                  },
                )}
              />
              <FormHelperText error={errors.password ? true : false}>
                {errors.password?.message}
              </FormHelperText>
            </FormControl>
            <p>{errorMessage}</p>
          </CardContent>

          <CardActions>
            <Button fullWidth={true} type="submit" variant="contained">
              Login
            </Button>
          </CardActions>
        </Card>
      </Box>
    </>
  );
}

export default Login;
