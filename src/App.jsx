import { useState } from "react";
import "./App.css";
import { Navbar } from "./Navbar";
import { Cart } from "./Cart";
import { Products } from "./Products";
import { Routes, Route } from "react-router-dom";
import products from "./data/Products.json";

function App() {
  // const [total, setTotal] = useState(0);
  const [cartCount, setCount] = useState([]);
  console.log(cartCount);
  function addToCart(id) {
    setCount([...cartCount, { id: id, count: 1 }]);
    cartCount.map((cart) => {
      cart.id;
    });
  }

  return (
    <>
      <h1>Bima African store</h1>
      <Navbar></Navbar>

      <Routes>
        <Route path="/cart" element={<Cart />} />
        <Route
          path="/"
          element={
            <Products
              productList={products}
              cartCount={cartCount}
              addToCart={addToCart}
            />
          }
        />
        {/* <Route
          path="/products"
          element={
            <Products
              productList={products}
              cartCount={cartCount}
              addToCart={setCount(cartCount + 1)}
            />
          }
        /> */}
      </Routes>
    </>
  );
}

export default App;
