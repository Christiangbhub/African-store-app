import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import CardMedia from "@mui/material/CardMedia";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import IconButton from "@mui/material/IconButton";
import Skeleton from "@mui/material/Skeleton";

function ProductBtn({
  auth,
  cartCount,
  id,
  setProductItems,
  productItems,
  products,
  addToUserCartDb,
  updateToUserCartDb,
}) {
  const starterCount = productItems.find((item) => item.productId === id) || 0;
  const [count, setCount] = useState(starterCount ? starterCount.quantity : 0);
  const addToCartBtn = (
    <Button variant="contained" onClick={increment}>
      <Typography>Add to cart</Typography>
    </Button>
  );

  const fullCartBtn = (
    <Box
      sx={{
        display: {
          xs: "flex",
          justifyContent: "start",
          alignItems: "center",
          gap: "20px",
        },
      }}
      className="fw"
    >
      <Button
        variant="contained"
        size="small"
        onClick={decrement}
        className="btn subtractBtn"
      >
        -
      </Button>
      <Typography>{count}</Typography>
      <Button
        variant="contained"
        size="small"
        onClick={increment}
        className="btn addBtn"
      >
        +
      </Button>
    </Box>
  );

  if (count === 0) {
    return addToCartBtn;
  } else {
    return fullCartBtn;
  }

  function increment() {
    setCount(count + 1);
    productDetailAdd();
  }
  function decrement() {
    setCount(count - 1);
    productDetailSubtract();
  }
  function productDetailAdd() {
    const existingProduct = productItems.find((item) => item.productId === id);
    const product = {
      productId: id,
      quantity: count + 1,
    };

    if (auth) {
      console.log("user auth  is : ", auth);
      addToUserCartDb(product, id);
    } else {
      console.log("user auth is : ", auth);
      if (existingProduct !== undefined) {
        const newArr = productItems.map((item) => {
          if (item.productId === existingProduct.productId) {
            return {
              ...item,
              quantity: item.quantity + 1,
            };
          }
          return item;
        });
        setProductItems(newArr);
      } else {
        setProductItems([...productItems, product]);
      }
    }
  }

  function productDetailSubtract() {
    const existingProduct = productItems.find((item) => item.productId === id);

    const product = {
      productId: id,
      quantity: count - 1,
    };

    if (auth) {
      console.log("user auth  is : ", auth);
      addToUserCartDb(product, id);
    } else {
      console.log("user auth is : ", auth);
      if (existingProduct !== undefined) {
        if (existingProduct.quantity === 1) {
          const newArr = productItems.filter(
            (item) => item.productId !== existingProduct.productId,
          );

          setProductItems(newArr);
        } else {
          const newArr = productItems.map((item) => {
            if (item.productId === existingProduct.productId) {
              return {
                ...item,
                quantity: item.quantity - 1,
              };
            }
            return item;
          });
          setProductItems(newArr);
        }
      } else {
        setProductItems([...productItems, product]);
      }
    }
  }
}

export function Products({
  userAuth,
  products,
  onAdd,
  updateCart,
  cartItems,
  search,
  setSearch,
  addToUserCart,
  updateToUserCart,
}) {
  const [loaded, setLoaded] = useState(false);
  //write logic to update the products list if search is not empty
  if (search !== "") {
    console.log(search);
    const userSearchProductList = products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase()),
    );

    if (
      userSearchProductList === undefined ||
      userSearchProductList.length === 0
    ) {
      return (
        <>
          <Button variant="contained">
            <IconButton onClick={() => setSearch("")}>
              <ArrowBackIcon sx={{ color: "white" }} />
            </IconButton>
          </Button>
          <p>Product not found</p>
        </>
      );
    }

    return (
      <>
        <Button variant="contained">
          <IconButton onClick={() => setSearch("")}>
            <ArrowBackIcon sx={{ color: "white" }} />
          </IconButton>
        </Button>
        {userSearchProductList.map((product) => (
          <Card
            key={product.id}
            className="products"
            sx={{ maxWidth: 500, my: 5 }}
          >
            {!loaded && <Skeleton variant="rectangular" height={100} />}
            <CardMedia
              component="img"
              image={product.image_url}
              title={product.name}
              onLoad={() => setLoaded(true)}
              sx={{ height: 100, display: loaded ? "block" : "none" }}
            />
            <Typography>{product.name}</Typography>
            <Typography>{product.type}</Typography>
            <Typography>{product.availability}</Typography>
            <Typography>{product.price}</Typography>
            <ProductBtn
              auth={userAuth}
              cartCount={onAdd}
              id={product.id}
              setProductItems={updateCart}
              productItems={cartItems}
              addToUserCartDb={addToUserCart}
              updateToUserCartDb={updateToUserCart}
            ></ProductBtn>
          </Card>
        ))}
      </>
    );
  }

  return (
    <Box
      component="div"
      className="prodItems"
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        flexWrap: "wrap",
        maxWidth: "100%",
        gap: 5,
        my: 5,
      }}
    >
      {products.map((product) => (
        <Card
          key={product.id}
          className="products"
          sx={{ flex: { md: "1 0 15em" } }}
        >
          {!loaded && <Skeleton variant="rectangular" height={100} />}
          <CardMedia
            component="img"
            image={product.image_url}
            title={product.name}
            onLoad={() => setLoaded(true)}
            sx={{ height: 100, display: loaded ? "block" : "none" }}
          />
          <CardContent>
            <Typography variant="h5">{product.name}</Typography>
            <Typography>{product.type}</Typography>
            <Typography>{product.availability}</Typography>
            <Typography variant="h6">${product.price}</Typography>
          </CardContent>
          <CardActions>
            <ProductBtn
              auth={userAuth}
              cartCount={onAdd}
              id={product.id}
              setProductItems={updateCart}
              productItems={cartItems}
              products={products}
              addToUserCartDb={addToUserCart}
              updateToUserCartDb={updateToUserCart}
            ></ProductBtn>
          </CardActions>
        </Card>
      ))}
    </Box>
  );
}
