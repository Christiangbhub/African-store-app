import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import { useState, useEffect } from "react";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import { Link } from "react-router-dom";
import { Form, useForm, Controller } from "react-hook-form";
import { display } from "@mui/system";

export function Checkout({ cartItems, products, count }) {
  const [checkoutCart, setCheckoutCart] = useState(cartItems);
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    const cart = products.filter((product) => {
      const newObj = cartItems.some((item) => item.productId === product.id);

      return newObj;
    });
    setCheckoutCart(cart);
  }, [cartItems]);

  const getQuantity = (id) => {
    const found = cartItems.find((item) => item.productId == id);
    return found != undefined ? found.quantity : 0;
  };
  const calculateSubTotal = () => {
    let counter = 0;
    const arrayValues = checkoutCart.map(
      (item) => getQuantity(item.id) * item.price,
    );
    counter = arrayValues.reduce((sum, item) => sum + item, 0);
    return counter;
  };

  const [shippingFee, setShippingFee] = useState(10);
  const [deliveryTypeValue, setDeliveryTypeValue] = useState("Regular");

  const total = calculateSubTotal();
  const taxes = (total * 15) / 100;

  const priorityShipping = (e) => {
    setShippingFee(30);
    setDeliveryTypeValue(e.target.value);
  };

  const regularShipping = (e) => {
    setShippingFee(10);
    setDeliveryTypeValue(e.target.value);
  };

  const ItemsInCart = checkoutCart.map((item) => {
    return (
      <>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
          }}
        >
          <IconButton LinkComponent={Link} to="/cart">
            <Badge color="secondary" badgeContent={getQuantity(item.id)}>
              <img className="image_small" src={item.image_url} />
            </Badge>
          </IconButton>{" "}
          <Typography variant="body">{item.name}</Typography>
          <Typography variant="h6" sx={{ marginLeft: "auto" }}>
            ${item.price * getQuantity(item.id)}
          </Typography>
        </Box>
      </>
    );
  });

  //formvalidation
  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors },
    control,
  } = useForm({
    defaultValues: {
      firstname: "",
      lastname: "",
      email: "",
      phone: "",
      postal: "",
      city: "",
      instructions: "",
      delivery_type: "Regular",
    },
  });
  const onSubmit = (data) => {
    if (data) {
      setHidden(false);
    } else {
      return;
    }
  };
  return (
    <>
      {!hidden && <OrderSummary checkoutCart={checkoutCart} />}
      {hidden && (
        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          <Grid container sx={{ p: 1 }} spacing={1} className="grid_container">
            <Grid size={6} className="chekout-details">
              <Card>
                <Typography variant="h5">
                  Payment and Shipping Details
                </Typography>
                <Box>
                  <TextField
                    error={errors.firstname ? true : false}
                    id="firstname"
                    label="First Name"
                    name="firstname"
                    variant="outlined"
                    {...register("firstname", {
                      required: "Firstname is required",
                      minLength: {
                        value: 3,
                        message: "Mininum characters is 3",
                      },
                      pattern: {
                        value: /\w/i,
                        message: "Invalid firstname",
                      },
                    })}
                    helperText={errors.firstname?.message}
                  />
                  <TextField
                    error={errors.lastname ? true : false}
                    id="lastname"
                    name="lastname"
                    label="Last Name"
                    variant="outlined"
                    {...register("lastname", {
                      required: "Lastname is required",
                      minLength: {
                        value: 3,
                        message: "Mininum characters is 3",
                      },
                      pattern: {
                        value: /\w/i,
                        message: "Invalid firstname",
                      },
                    })}
                    helperText={errors.lastname?.message}
                  />
                  <TextField
                    error={errors.email ? true : false}
                    id="email"
                    name="email"
                    label="Email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Za-z0-9]+@[A-Za-z]+\.[A-Za-z]{2,}$/,
                        message: "Invalid email",
                      },
                    })}
                    variant="outlined"
                    fullWidth
                    helperText={errors.email?.message}
                  />
                  <TextField
                    error={errors.phone ? true : false}
                    id="phone"
                    name="phone"
                    {...register("phone", {
                      required: "phone number is required",
                      pattern: {
                        value: /^[0-9]+\-*\s*[0-9]+\-*\s*[0-9]{4}$/,
                        message: "Invalid phone number",
                      },
                      minLength: {
                        value: 10,
                        message: "Minimum length is 10",
                      },
                    })}
                    label="Phone Number"
                    variant="outlined"
                    type="text"
                    helperText={errors.phone?.message}
                  />
                  <TextField
                    error={errors.city ? true : false}
                    name="city"
                    id="city"
                    {...register("city", {
                      required: "City is required",
                      pattern: { value: /[A-Za-z]+/, message: "Invalid city" },
                    })}
                    label="City"
                    variant="outlined"
                    helperText={errors.city?.message}
                  />
                  <TextField
                    error={errors.postal ? true : false}
                    id="postal"
                    name="postal"
                    {...register("postal", {
                      required: "postal code is required",
                      pattern: {
                        value: /^[A-Za-z]\d[A-Za-z]\s*\d[A-Za-z]\d$/,
                        //M3N 2J7
                        message: "Incorrect postal code format",
                      },
                    })}
                    label="Postal Code"
                    variant="outlined"
                    helperText={errors.postal?.message}
                  />
                  <TextField
                    fullWidth
                    name="instructions"
                    {...register("instructions")}
                    id="instructions"
                    label="Additional Instructions"
                    variant="outlined"
                    multiline
                    rows={3}
                  />
                  <Box>
                    <Typography variant="h5">Delivery Type</Typography>
                    <Controller
                      name="delivery_type"
                      control={control}
                      render={({ field }) => (
                        <RadioGroup {...field}>
                          <FormControlLabel
                            value="Priority"
                            control={<Radio />}
                            label="Priority"
                            onChange={(e) => priorityShipping(e)}
                          />

                          <FormControlLabel
                            value="Regular"
                            control={<Radio />}
                            label="Regular"
                            onChange={(e) => regularShipping(e)}
                          />
                        </RadioGroup>
                      )}
                    />
                  </Box>
                </Box>
              </Card>
            </Grid>
            <Grid size={4} className="checkout-card">
              <Card>
                <Typography variant="h5">Checkout Cart</Typography>

                {ItemsInCart}
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography variant="body">Subtotal</Typography>
                  <Typography variant="body">${total}</Typography>
                </Box>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography variant="body">Shipping</Typography>
                  <Typography variant="body">${shippingFee}</Typography>
                </Box>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography variant="body">Taxes</Typography>
                  <Typography variant="body">${taxes.toFixed(2)}</Typography>
                </Box>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography variant="body">Total</Typography>
                  <Typography variant="h5">
                    ${(total + taxes + shippingFee).toFixed(2)}
                  </Typography>
                </Box>
                <Button
                  type="submit"
                  fullWidth
                  color="primary"
                  variant="contained"
                >
                  Continue to Payment
                </Button>
              </Card>
            </Grid>
          </Grid>
        </Box>
      )}
    </>
  );
}
