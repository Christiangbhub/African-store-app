import { useState } from "react";
import "./App.css";
import { Navbar } from "./Navbar";
import { Cart } from "./Cart";
import { Products } from "./Products";
import { Routes, Route } from "react-router-dom";

function App() {
  const [total, setTotal] = useState(0);

  return (
    <>
      <h1>Bima African store</h1>
      <Navbar totalCartItems={total}></Navbar>

      {/* <Products
        onAdd={() => {
          setTotal(total + 1);
        }}
        onRemove={() => setTotal(total - 1)}
      ></Products> */}

      <Routes>
        <Route path="/cart" element={<Cart />} />
        <Route
          path="/"
          element={
            <Products
              onAdd={() => {
                setTotal(total + 1);
              }}
              onRemove={() => setTotal(total - 1)}
            />
          }
        />
        <Route
          path="/products"
          element={
            <Products
              onAdd={() => {
                setTotal(total + 1);
              }}
              onRemove={() => setTotal(total - 1)}
            />
          }
        />
      </Routes>
    </>
  );
}

export default App;
