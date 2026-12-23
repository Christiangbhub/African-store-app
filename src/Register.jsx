import * as React from "react";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Input from "@mui/material/Input";
import FilledInput from "@mui/material/FilledInput";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import InputAdornment from "@mui/material/InputAdornment";
import FormHelperText from "@mui/material/FormHelperText";
import FormControl from "@mui/material/FormControl";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import InfoOutlined from "@mui/icons-material/InfoOutlined";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "./backend/firebase";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import CardHeader from "@mui/material/CardHeader";
import Typography from "@mui/material/Typography";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useForm } from "react-hook-form";

export function Register() {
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

  const creatUser = () => {
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed up
        const user = userCredential.user;
        console.log(user);
        navigate("/checkout");
        // ...
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;

        switch (errorCode) {
          case "auth/weak-password":
            setErrorMessage("Password should be at least 6 characters");
          case "auth/email-already-in-use":
            setErrorMessage("User already exists");
        }
        setPassword("");
        // ..
      });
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
    creatUser();
  };

  return (
    <>
      <p>Register page</p>

      <Box
        component="form"
        autoComplete="off"
        onSubmit={handleSubmit(onSubmit)}
        method="post"
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "50vh",
        }}
      >
        <Card>
          <Typography variant="h4">Create an account</Typography>

          <CardContent>
            <FormControl fullWidth={true}>
              <TextField
                error={errors.email ? true : false}
                id="filled-required"
                label="Email"
                variant="filled"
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
                value={email}
              />
            </FormControl>
            <FormControl fullWidth={true} sx={{ my: 1 }}>
              <InputLabel htmlFor={`${filledPasswordId}-input`}>
                Password
              </InputLabel>
              <FilledInput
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
            <p>{errorMessage}</p>{" "}
          </CardContent>
          <CardActions
            sx={{ display: "flex", flexDirection: "column", gap: 1 }}
          >
            <Button fullWidth type="submit" variant="contained">
              <Typography component={Link} to={"/login"}>
                Register
              </Typography>
            </Button>
            <Button fullWidth variant="outlined">
              <Typography component={Link} to={"/login"}>
                Sign in
              </Typography>
            </Button>
          </CardActions>
        </Card>
      </Box>
    </>
  );
}
