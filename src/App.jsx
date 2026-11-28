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

  return (
    <>
      <h1>Bima African store</h1>
      <Navbar count={cartCount} setSearch={setUserSearch}></Navbar>

      <Routes>
        <Route
          path="/cart"
          element={
            <Cart
              cartItems={productsInCart}
              products={products}
              count={cartCount}
              setCount={setCartCount}
            />
          }
        />
        <Route
          path="/"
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
