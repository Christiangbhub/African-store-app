import { useState } from "react";
import "./App.css";
import { Navbar } from "./Navbar";
import { Products } from "./Products";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Bima African store</h1>
      <Navbar></Navbar>

      <Products></Products>
    </>
  );
}

export default App;
