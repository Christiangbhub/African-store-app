import { useState, useEffect } from "react";
import "./App.css";
import { Navbar } from "./Navbar";
import { Cart } from "./Cart";
import { Products } from "./Products";
import { Routes, Route } from "react-router-dom";
import products from "./data/Products.json"; //data model
import Home from "./Home.jsx";
import SignIn from "./Login.jsx";
import Login from "./Login.jsx";
import { Checkout } from "./Checkout.jsx";
import { auth } from "./backend/firebase.js";
import { onAuthStateChanged } from "firebase/auth";
import { Register } from "./Register.jsx";
import { ProtectedRoute } from "./utils/ProtectedRoute.jsx";

function App() {
  const [productsInCart, setProductsInCart] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [userSearch, setUserSearch] = useState("");
  const [hideInput, setHideInput] = useState(false);

  useEffect(() => {
    // code runs once. because of [] empty array dependency
    //ovbserves if user is signed in or not
    onAuthStateChanged(auth, (user) => {
      if (user) {
        // User is signed in
        const uid = user.uid;
        console.log("Signed in as:", user.email);
      } else {
        // User is signed out
        console.log("No user is signed in");
      }
    });
  }, []);

  if (auth) {
  }

  return (
    <>
      <Navbar
        count={cartCount}
        search={userSearch}
        setSearch={setUserSearch}
        inputStatus={hideInput}
      ></Navbar>

      <Routes>
        <Route
          path="/cart"
          element={
            <Cart
              cartItems={productsInCart}
              products={products}
              count={cartCount}
              setCount={setCartCount}
              setSearch={setUserSearch}
              setInputStatus={setHideInput}
            />
          }
        />
        <Route element={<ProtectedRoute />}>
          <Route path="/checkout" element={<Checkout />} />
        </Route>
        <Route path="*" element={<Home setSearch={setUserSearch}></Home>} />
        <Route path="/" element={<Home setSearch={setUserSearch}></Home>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/products"
          element={
            <Products
              products={products}
              onAdd={setCartCount}
              countValue={cartCount}
              updateCart={setProductsInCart}
              cart={productsInCart}
              search={userSearch}
              setSearch={setUserSearch}
            />
          }
        />
      </Routes>
    </>
  );
}

export default App;
