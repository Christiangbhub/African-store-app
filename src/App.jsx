import { useState } from "react";
import "./App.css";
import { Navbar } from "./Navbar";
import { Products } from "./Products";
import { Cart } from "./Cart";

function App() {
  const [total, setTotal] = useState(0);

  return (
    <>
      <h1>Bima African store</h1>
      <Navbar totalCartItems={total}></Navbar>

      <Products
        onAdd={() => {
          setTotal(total + 1);
        }}
        onRemove={() => setTotal(total - 1)}
      ></Products>
      <Cart></Cart>
    </>
  );
}

export default App;
