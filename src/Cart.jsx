import { use, useState } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import CardMedia from "@mui/material/CardMedia";
import IconButton from "@mui/material/IconButton";

import DeleteIcon from "@mui/icons-material/Delete";

export function Cart({ cartItems, products, count, setCount, setInputStatus }) {
  function CartMenu({ id, quantity, setCount }) {
    //function to find cartQuantity

    const addCartQty = () => {
      setCount((count) => count + 1);
      const check = cartItems.find((item) => item.productId === id);
      if (check !== undefined) {
        check.quantity += 1;
      }
    };
    const subtractCartQty = () => {
      setCount((count) => count - 1);
      const check = cartItems.find((item) => item.productId === id);
      if (check !== undefined) {
        check.quantity -= 1;
      }
    };

    return (
      <Box
        sx={{
          display: {
            xs: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "20px",
          },
        }}
        className="fw"
      >
        <Button
          variant="contained"
          size="small"
          onClick={subtractCartQty}
          className="btn subtractBtn"
        >
          -
        </Button>
        <Typography>{quantity}</Typography>
        <Button
          variant="contained"
          size="small"
          onClick={addCartQty}
          className="btn addBtn"
        >
          +
        </Button>
      </Box>
    );
  }

  const cartQuantity = (id) => {
    const check = cartItems.find((item) => item.productId === id);
    if (check !== undefined) {
      return check.quantity;
    }
  };
  if (cartItems.length === 0 || count === 0) {
    return <p>Cart is empty</p>;
  }
  const cart = products.filter((product) => {
    const newObj = cartItems.some((item) => item.productId === product.id);
    return newObj;
  });

  const [items, setItems] = useState(cart);

  //function to calculate subtotal

  const total = items.reduce(
    (sum, item) => sum + item.price * cartQuantity(item.id),
    0,
  );

  const removeItemFromCart = (id, quantity) => {
    setItems(items.filter((c) => c.id !== id));
    setCount((count) => count - quantity);

    const check = cartItems.find((item) => item.productId === id);
    if (check !== undefined) {
      check.quantity -= quantity;
    }
  };

  const display = items.map((item) => {
    if (cartQuantity(item.id) === 0) {
      return;
    }
    return (
      <div key={item.id} className="left_item">
        <Box className="products">
          <Card>
            <CardContent>
              <IconButton
                size="large"
                edge="start"
                color="inherit"
                aria-label="delete-icon"
                onClick={() =>
                  removeItemFromCart(item.id, cartQuantity(item.id))
                }
              >
                <DeleteIcon
                  sx={{
                    "&:hover, &:active": {
                      color: "#bc5555",
                      transform: "scale(1.05)",
                    },
                  }}
                />
              </IconButton>

              <CardMedia
                sx={{ height: 100 }}
                image={item.image_url}
                title={item.name}
              ></CardMedia>
              <Typography variant="h5">{item.name}</Typography>
              <Typography>{item.type}</Typography>
              <Typography>{item.availability}</Typography>
              <Typography variant="h6">${item.price}</Typography>
            </CardContent>
            <CardActions>
              <CartMenu
                id={item.id}
                quantity={cartQuantity(item.id)}
                setCount={setCount}
              ></CartMenu>
            </CardActions>
          </Card>
        </Box>
      </div>
    );
  });

  return (
    <>
      <Box className="grid_container">
        <div className="left">{display}</div>
        <Box className="right" sx={{ my: 5 }}>
          <Typography variant="h5">Subtotal:{total.toFixed(2)}</Typography>
          <Button variant="contained" color="success">
            Checkout
          </Button>
        </Box>
      </Box>
    </>
  );
}
