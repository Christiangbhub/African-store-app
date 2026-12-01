import { useState } from "react";
import "./App.css";
import { Navbar } from "./Navbar";
import { Cart } from "./Cart";
import { Products } from "./Products";
import { Routes, Route } from "react-router-dom";
import products from "./data/Products.json"; //data model

function App() {
  const [productsInCart, setProductsInCart] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [userSearch, setUserSearch] = useState("");
  const [hideInput, setHideInput] = useState(false);

  function Home() {
    return (
      <>
        <h1>Welcome to Bima foods</h1>
      </>
    );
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
        <Route path="/" element={<Home></Home>} />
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
