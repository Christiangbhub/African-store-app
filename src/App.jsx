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
import { onAuthStateChanged, signOut } from "firebase/auth";
import { Register } from "./Register.jsx";
import { ProtectedRoute } from "./utils/ProtectedRoute.jsx";
import { auth, db } from "./backend/firebase.js";
import {
  collection,
  addDoc,
  getDoc,
  doc,
  updateDoc,
  setDoc,
} from "firebase/firestore";

function App() {
  const savedProducts = localStorage.getItem("cartItems");
  const savedCount = localStorage.getItem("cartCount");

  //retrieve the usersproducts in cart from the db.
  //lookup https://firebase.google.com/docs/firestore/query-data/get-data#get_all_documents_in_a_collection

  const [productsInCart, setProductsInCart] = useState(
    JSON.parse(savedProducts) || [],
  );
  const [cartCount, setCartCount] = useState(JSON.parse(savedCount) || 0);
  const [userSearch, setUserSearch] = useState("");
  const [hideInput, setHideInput] = useState(false);

  const [userAuth, setUserAuth] = useState(auth);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    //ovbserver. always watching for changes. if user is signed in or not
    const unsubscribe = () => {
      onAuthStateChanged(userAuth, () => {
        if (userAuth.currentUser !== null) {
          // User is signed in
          console.log(userAuth.currentUser.email);
          setIsLoading(false);
        } else {
          // User is signed out
          setIsLoading(true);
          console.log("No user is signed in");
        }
      });
    };
    return unsubscribe();
  }, [isLoading]);

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(productsInCart));
    localStorage.setItem("cartCount", JSON.stringify(cartCount));

    if (cartCount === 0) {
      localStorage.removeItem("cartItems");
    }
  }, [productsInCart, cartCount]);

  const logout = (userAuth) => {
    signOut(userAuth)
      .then(() => {
        console.log("sign out successfully");
      })
      .error((error) => {
        console.log(error);
      });
  };

  const userAddToCartdb = async (cartData, productId) => {
    //get user authentication
    const user = auth.currentUser;

    if (user) {
      const uid = user.uid;

      try {
        const documentRef = await setDoc(
          doc(db, `users/${uid}/cart/${productId}`),
          cartData,
        );
        console.log("document created: ", documentRef);
      } catch (error) {
        console.log(error);
      }
    } else {
      console.log("user is not logged in");
    }
  };

  //update fields in an existing documunt
  const updateUserCart = async (quantity, productId) => {
    //get user authentication
    const user = auth.currentUser;

    if (user) {
      const uid = user.uid;
      const docRef = doc(db, `users/${uid}/cart/${productId}`);

      try {
        await updateDoc(docRef, {
          quantity: quantity,
        });
        console.log("user updated a document");
      } catch (error) {
        console.log(error);
      }
    } else {
      console.log("user is not logged in");
    }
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
              updateCart={setProductsInCart}
            />
          }
        />

        <Route element={<ProtectedRoute status={isLoading} />}>
          <Route
            path="/checkout"
            element={
              <Checkout
                cartItems={productsInCart}
                products={products}
                count={cartCount}
              />
            }
          />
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
              addToUserCart={userAddToCartdb}
              updateToUserCart={updateUserCart}
            />
          }
        />
      </Routes>
    </>
  );
}

export default App;
