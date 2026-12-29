import { useState, useEffect, use } from "react";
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
  deleteDoc,
  getDocs,
  doc,
  updateDoc,
  setDoc,
} from "firebase/firestore";

function App() {
  const localStorageDb = JSON.parse(localStorage.getItem("cartItems"));
  const [cart, setCart] = useState(
    localStorageDb !== null ? localStorageDb : [],
  );
  const [userAuth, setUserAuth] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const [userSearch, setUserSearch] = useState("");
  const [hideInput, setHideInput] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [isCartLoading, setIsCartLoading] = useState(true);

  //get data from db
  const getUserCartFromDb = async () => {
    const user = auth.currentUser;

    if (user) {
      const uid = user.uid;
      try {
        const querySnapshot = await getDocs(
          collection(db, `users/${uid}/cart/`),
        );
        const dbArr = querySnapshot.docs.map((doc) => doc.data());
        setCart(dbArr);
      } catch (error) {
        console.log(error);
      } finally {
        setIsCartLoading(false); // new
      }
    } else {
      console.log("no user is signed in");
    }
  };

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    //ovbserver. always watching for changes. if user is signed in or not
    const unsubscribe = onAuthStateChanged(auth, () => {
      console.log("observer is running");
      if (auth.currentUser !== null) {
        // User is signed in
        setUserAuth(true);
        console.log("user : ", auth.currentUser.email, "status: ", userAuth);
        getUserCartFromDb();
        setIsLoading(false);
      } else {
        // User is signed out
        setUserAuth(false);
        setIsLoading(true);
        setIsCartLoading(false);
        console.log("No user is signed in, status: ", userAuth);
      }
    });

    return unsubscribe;
  }, []);

  const logout = (userAuth) => {
    signOut(userAuth)
      .then(() => {
        console.log("sign out successfully");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const userAddToCartdb = async (cartData, productId) => {
    //get user authentication
    const user = auth.currentUser;

    if (user) {
      const uid = user.uid;

      try {
        await setDoc(doc(db, `users/${uid}/cart/${productId}`), cartData);
        console.log("document created");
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
        console.log("document updated");
      } catch (error) {
        console.log(error);
      }
    } else {
      console.log("user is not logged in");
    }
  };

  const deleteUserCart = async (id) => {
    //if user is logged in
    const user = auth.currentUser;

    if (user) {
      const uid = user.uid;
      const docRef = doc(db, `users/${uid}/cart/${id}`); //find the path document/id

      try {
        await deleteDoc(docRef); //delete document.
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
              cartItems={cart}
              products={products}
              count={cartCount}
              setSearch={setUserSearch}
              setInputStatus={setHideInput}
              updateCart={setCart}
              deleteCart={deleteUserCart}
              updateUserCartDb={updateUserCart}
              isCartLoading={isCartLoading}
            />
          }
        />

        <Route element={<ProtectedRoute status={isLoading} />}>
          <Route
            path="/checkout"
            element={
              <Checkout
                cartItems={cart}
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
              userAuth={userAuth}
              products={products}
              countValue={cartCount}
              updateCart={setCart}
              cartItems={cart}
              count={cartCount}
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
