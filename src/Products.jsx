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
import { auth, db } from "./backend/firebase.js";
import {
  collection,
  addDoc,
  getDoc,
  updateDoc,
  setDoc,
} from "firebase/firestore";

const userAddToCartdb = async (
  productId,
  productName,
  productPrice,
  productQuantity,
) => {
  const cart = {
    productId: productId,
    productName: productName,
    productPrice: productPrice,
    productQuantity: productQuantity,
  };

  //get user authentication
  const user = auth.currentUser;

  if (user) {
    const uid = user.uid;

    try {
      const documentRef = await setDoc(
        collection(db, "users", uid, "cart", productId),
        cart,
      );
      console.log("document created: ", documentRef);
    } catch (error) {
      console.log(error);
    }

    console.log("user created a document");
  } else {
    console.log("user is not logged in");
  }
};

const updateUserCart = async (quantity) => {
  //get user authentication
  const user = auth.currentUser;

  if (user) {
    const docRef = doc(db, "users", user.uid, "cart");

    try {
      await updateDoc(docRef, {
        productQuantity: quantity,
      });
      console.log("user updated a document");
    } catch (error) {
      console.log(error);
    }
  } else {
    console.log("user is not logged in");
  }
};
function ProductBtn({
  cartCount,
  id,
  setProductItems,
  productItems,
  products,
}) {
  const starterCount = productItems.find((item) => item.productId === id);
  const [count, setCount] = useState(starterCount ? starterCount.quantity : 0); //each product has their own count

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
    cartCount((count) => count + 1); //set the totalcount use the previous value each time then add 1
    setCount(count + 1); //update the count value on later render
    productDetailAdd();
  }
  function decrement() {
    cartCount((count) => count - 1); //set the totalcount use the previous value each time then add 1
    setCount(count - 1); //update the count value on later render
    productDetailSubtract();
  }
  function productDetailAdd() {
    const existingProduct = productItems.find((item) => item.productId === id);
    const existingProductDetail = products.find(
      (item) => item.id === existingProduct.productId,
    );

    const product = {
      productId: id,
      quantity: count + 1,
    };

    if (existingProduct !== undefined) {
      existingProduct.quantity += 1;
    } else {
      userAddToCartdb(
        existingProduct.productId,
        existingProductDetail.name,
        existingProductDetail.price,
        existingProduct.quantity,
      );
      setProductItems((oldCart) => {
        return [...oldCart, product];
      });
    }
  }

  function productDetailSubtract() {
    const existingProduct = productItems.find((item) => item.productId === id);

    const product = {
      productId: id,
      quantity: count - 1,
    };

    if (existingProduct !== undefined) {
      existingProduct.quantity -= 1;
    } else {
      setProductItems((oldCart) => {
        return [...oldCart, product];
      });
    }
  }
}

export function Products({
  products,
  onAdd,
  updateCart,
  cart,
  search,
  setSearch,
}) {
  //write logic to update the products list if search is not empty
  if (search !== "") {
    console.log(search);
    const userSearchProductList = products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase()),
    );
    console.log(userSearchProductList);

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
            <CardMedia
              sx={{ height: 200 }}
              image={product.image_url}
              title={product.name}
            />
            <Typography>{product.name}</Typography>
            <Typography>{product.type}</Typography>
            <Typography>{product.availability}</Typography>
            <Typography>{product.price}</Typography>
            <ProductBtn
              cartCount={onAdd}
              id={product.id}
              setProductItems={updateCart}
              productItems={cart}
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
          <CardMedia
            sx={{ height: 300 }}
            image={product.image_url}
            title={product.name}
          />
          <CardContent>
            <Typography variant="h5">{product.name}</Typography>
            <Typography>{product.type}</Typography>
            <Typography>{product.availability}</Typography>
            <Typography variant="h6">${product.price}</Typography>
          </CardContent>
          <CardActions>
            <ProductBtn
              cartCount={onAdd}
              id={product.id}
              setProductItems={updateCart}
              productItems={cart}
              products={products}
            ></ProductBtn>
          </CardActions>
        </Card>
      ))}
    </Box>
  );
}
