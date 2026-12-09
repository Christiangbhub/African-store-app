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
import { onAuthStateChanged, signOut } from "firebase/auth";
import { Register } from "./Register.jsx";
import { ProtectedRoute } from "./utils/ProtectedRoute.jsx";

function App() {
  const [productsInCart, setProductsInCart] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [userSearch, setUserSearch] = useState("");
  const [hideInput, setHideInput] = useState(false);

  const [userAuth, setUserAuth] = useState(auth);
  const [isLoading, setIsLoading] = useState(true);
  async function getUserAuthenticationStatus(userAuth, user) {
    if (userAuth) {
      // User is signed in
      console.log("isLoading: ", isLoading);
      if (user === null) {
        console.log("user is not logged in");
      } else {
        {
          console.log("user: ", user.email);
          setIsLoading(false);
        }
      }
    } else {
      // User is signed out
      console.log("No user is signed in");
    }
    return user;
  }
  useEffect(() => {
    // code runs once. because of [] empty array dependency
    //ovbserver. always watching for changes. if user is signed in or not
    onAuthStateChanged(userAuth, (user) => {
      const userLogin = getUserAuthenticationStatus(userAuth, user);
      console.log(userLogin);
    });
  }, [isLoading]);

  const logout = (userAuth) => {
    signOut(userAuth)
      .then(() => {
        console.log("sign out successfully");
      })
      .error((error) => {
        console.log(error);
      });
  };

  return (
    <>
      <Navbar
        count={cartCount}
        search={userSearch}
        setSearch={setUserSearch}
        inputStatus={hideInput}
        logout={logout}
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

        <Route element={<ProtectedRoute status={isLoading} />}>
          <Route path="/checkout" element={<Checkout />} />
        </Route>

        {/* <Route path="*" element={<Home setSearch={setUserSearch}></Home>} /> */}
        <Route path="/" element={<Home setSearch={setUserSearch}></Home>} />
        <Route path="/login" element={<Login loginStatus={isLoading} />} />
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
