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

export function Checkout({ cartItems, products, count }) {
  const [checkoutCart, setCheckoutCart] = useState(cartItems);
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

  const total = calculateSubTotal();
  const taxes = (total * 15) / 100;

  const priorityShipping = () => {
    setShippingFee(30);
  };

  const regularShipping = () => {
    setShippingFee(10);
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

  const handleSubmitForm = (e) => {
    e.preventDefault();

    const formValues = new FormData(e.target);
    const data = Object.fromEntries(formValues.entries());
    console.log("form inputs: ", data);
  };

  return (
    <>
      <Box component="form" onSubmit={(e) => handleSubmitForm(e)}>
        <Grid container sx={{ p: 1 }} spacing={1} className="grid_container">
          <Grid size={6} className="chekout-details">
            <Card>
              <Typography variant="h5">Payment and Shipping Details</Typography>
              <Box>
                <TextField
                  id="firstname"
                  label="First Name"
                  name="firstname"
                  required
                  variant="outlined"
                />
                <TextField
                  id="lastname"
                  name="lastname"
                  label="Last Name"
                  required
                  variant="outlined"
                />
                <TextField
                  id="email"
                  name="email"
                  label="Email"
                  required
                  variant="outlined"
                  fullWidth
                />
                <TextField
                  id="phone"
                  name="phone"
                  label="Phone Number"
                  required
                  variant="outlined"
                  type="number"
                />
                <TextField
                  name="city"
                  id="city"
                  label="City"
                  required
                  variant="outlined"
                />
                <TextField
                  id="postal"
                  name="postal"
                  label="Postal Code"
                  required
                  variant="outlined"
                />
                <TextField
                  fullWidth
                  name="instructions"
                  id="instructions"
                  label="Additional Instructions"
                  variant="outlined"
                  multiline
                  rows={3}
                />
                <Box>
                  <Typography variant="h5">Delivery Type</Typography>
                  <RadioGroup name="delivery-type" defaultValue="Regular">
                    <FormControlLabel
                      value="Priority"
                      control={<Radio />}
                      label="Priority"
                      onChange={() => priorityShipping()}
                    />
                    <FormControlLabel
                      value="Regular"
                      control={<Radio />}
                      label="Regular"
                      onChange={() => regularShipping()}
                    />
                  </RadioGroup>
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
    </>
  );
}
