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

export function Checkout({ cartItems, products, count }) {
  // console.log(cartItems);
  return (
    <>
      <Box>
        <Grid container sx={{ p: 1 }} spacing={1} className="grid_container">
          <Grid size={6} className="chekout-details">
            <Card>
              <Typography variant="h5">Payment and Shipping Details</Typography>
              <Box component="form">
                <TextField
                  id="firstname"
                  label="First Name"
                  required
                  variant="filled"
                />
                <TextField
                  id="lastname"
                  label="Last Name"
                  required
                  variant="filled"
                />
                <TextField
                  id="email"
                  label="Email"
                  required
                  variant="filled"
                  fullWidth
                />
                <TextField
                  id="phone"
                  label="Phone Number"
                  required
                  variant="filled"
                  type="number"
                />
                <TextField id="city" label="City" required variant="filled" />
                <TextField
                  id="postal"
                  label="Postal Code"
                  required
                  variant="filled"
                />
                <TextField
                  fullWidth
                  id="instructions"
                  label="Additional Instructions"
                  required
                  variant="filled"
                  multiline
                  rows={3}
                />
                <Box>
                  <Typography variant="h5">Delivery Type</Typography>
                  <RadioGroup>
                    <FormControlLabel
                      value="Priority"
                      control={<Radio />}
                      label="Priority"
                    />
                    <FormControlLabel
                      value="Regular"
                      control={<Radio />}
                      label="Regular"
                    />
                  </RadioGroup>
                </Box>
              </Box>
            </Card>
          </Grid>
          <Grid size={4} className="checkout-card">
            <Card>
              <Typography variant="h5">Checkout Cart</Typography>
              <Box></Box>
              <TextField
                id="coupon"
                label="Coupon code"
                variant="filled"
              ></TextField>
              <Box>
                <Typography variant="body">Subtotal</Typography>
                <Typography variant="body">$0</Typography>
              </Box>
              <Box>
                <Typography variant="body">Shipping</Typography>
                <Typography variant="body">$0</Typography>
              </Box>
              <Box>
                <Typography variant="body">Taxes</Typography>
                <Typography variant="body">$0</Typography>
              </Box>
              <Box>
                <Typography variant="body">Total</Typography>
                <Typography variant="body">$0</Typography>
              </Box>
              <Button color="primary" variant="contained">
                Continue to Payment
              </Button>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </>
  );
}
