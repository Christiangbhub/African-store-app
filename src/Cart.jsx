import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import CardMedia from "@mui/material/CardMedia";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";
import CircularProgress from "@mui/material/CircularProgress";
import Skeleton from "@mui/material/Skeleton";

function CartMenu({
  id,
  quantity,
  cartItems,
  updateCartItems,
  updateToUserCartDb,
  deleteUserCart,
}) {
  //function to find cartQuantity

  const addCartQty = () => {
    updateCartItems(
      cartItems.map((item) =>
        item.productId === id ? { ...item, quantity: quantity + 1 } : item,
      ),
    );
    updateToUserCartDb(quantity + 1, id);
  };
  const subtractCartQty = () => {
    if (quantity === 1) {
      updateCartItems(cartItems.filter((item) => item.productId !== id));
      deleteUserCart(id);
    } else {
      updateCartItems(
        cartItems.map((item) =>
          item.productId === id ? { ...item, quantity: quantity - 1 } : item,
        ),
      );
      updateToUserCartDb(quantity - 1, id);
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
export function Cart({
  cartItems,
  products,
  count,
  setCount,
  setSearch,
  updateCart,
  deleteCart,
  updateUserCartDb,
  isCartLoading,
}) {
  // console.log(cartItems);
  const [loaded, setLoaded] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    setSearch("");
  }, []);
  const [items, setItems] = useState([cartItems]);

  const cart = products.filter((product) => {
    const newObj = cartItems.some((item) => item.productId === product.id);

    return newObj;
  });
  useEffect(() => {
    setItems(cart);
  }, [cartItems]);

  if (isCartLoading) {
    return <CircularProgress />;
  } else {
    if (cartItems.length === 0 || count === 0) {
      return <p>Cart is empty</p>;
    }
  }

  const cartQuantity = (id) => {
    const check = cartItems.find((item) => item.productId === id);
    if (check !== undefined) {
      return check.quantity;
    }
  };

  //function to calculate subtotal

  const total = items.reduce(
    (sum, item) => sum + item.price * cartQuantity(item.id),
    0,
  );

  const removeItemFromCart = (id, quantity) => {
    const updatedItems = cartItems.filter((item) => item.productId !== id);
    updateCart(updatedItems);

    console.log(updatedItems);

    const check = cartItems.find((item) => item.productId === id);
    if (check !== undefined) {
      check.quantity -= quantity;
      updateUserCartDb(check.quantity, id);
    }
  };

  function handleDeleteCart(id) {
    removeItemFromCart(id, cartQuantity(id));
    deleteCart(id);
  }

  const display = items.map((item) => {
    if (cartQuantity(item.id) === 0) {
      return;
    }
    return (
      <div key={item.id} className="left_item">
        {/* flex container */}
        <Box className="products">
          {/* flex item */}
          <Card sx={{ my: 2, boxShadow: 5 }}>
            <Box
              sx={{
                display: { md: "flex", justifyContent: "space-between" },
              }}
            >
              <IconButton
                sx={{
                  order: 2,
                  cursor: "pointer",
                  height: "fit-content",
                  alignSelf: "flex-end",
                }}
                size="large"
                edge="start"
                color="inherit"
                aria-label="delete-icon"
                onClick={() => handleDeleteCart(item.id)}
              >
                <DeleteIcon
                  sx={{
                    "&:hover, &:active": {
                      color: "#bb2525",

                      transform: "scale(1.05)",
                    },
                  }}
                />
              </IconButton>

              <Box
                sx={{ maxWidth: { xs: "100%", md: "20rem" }, flex: "1 0 0" }}
              >
                {!loaded && <Skeleton variant="rectangular" height={100} />}
                <CardMedia
                  component="img"
                  image={item.image_url}
                  title={item.name}
                  onLoad={() => setLoaded(true)}
                  sx={{ height: 200, display: loaded ? "block" : "none" }}
                />
              </Box>
              <Box>
                <CardContent>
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
                    cartItems={cartItems}
                    updateCartItems={updateCart}
                    updateToUserCartDb={updateUserCartDb}
                    deleteUserCart={deleteCart}
                  ></CartMenu>
                </CardActions>
              </Box>
            </Box>
          </Card>
        </Box>
      </div>
    );
  });

  return (
    <>
      <Box
        className="container"
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          gap: 5,
        }}
      >
        <Box
          className="left"
          sx={{
            flex: { md: "1 0 0" },
          }}
        >
          {display}
        </Box>
        <Box
          className="right"
          sx={{
            flex: { md: "1 0 0" },
            alignSelf: "center",
            my: 5,
            textAlign: { xs: "center", md: "initial" },
          }}
        >
          <Typography variant="h5">Subtotal:{total.toFixed(2)}</Typography>
          <Button
            onClick={() => navigate("/checkout")}
            variant="contained"
            color="success"
          >
            Checkout
          </Button>
        </Box>
      </Box>
    </>
  );
}
