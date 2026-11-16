import { useState } from "react";
import products from "./data/Products.json";
function Tag({ tagType }) {
  if (tagType === "In stock") {
    return <p className="stock">{tagType}</p>;
  }
  return <p className="tag">{tagType}</p>;
}

function CartBtn({ addToTotal, removeFromTotal }) {
  const [cartCount, setCount] = useState(0); //react hooks

  const cart = (
    <button onClick={addToCart} className="btn fw" id="cartBtn">
      Add to Cart
    </button>
  );

  function addToCart() {
    if (cartCount === 6) {
      return;
    }
    setCount(cartCount + 1);
    addToTotal();
  }
  function removeFromCart() {
    setCount(cartCount - 1);
    removeFromTotal();
  }

  if (cartCount === 0) {
    return cart;
  }

  const fullCart = (
    <div className="cart_container">
      <div onClick={removeFromCart} className="subtractBtn">
        -
      </div>
      <button className="btn" id="cartBtn">
        {cartCount}
      </button>
      <div onClick={addToCart} className="addBtn">
        +
      </div>
    </div>
  );
  return fullCart;
}

export function Products({ onAdd, onRemove }) {
  const productList = products.map((product) => (
    <li key={product.id}>
      <div className="products">
        <img src={product.image_url} alt="produce" />
        <h2>{product.name}</h2>
        <p>{product.type}</p>
        <Tag tagType={product.availability}></Tag>
        <p>
          <strong>${product.price}</strong>
        </p>

        <CartBtn addToTotal={onAdd} removeFromTotal={onRemove}></CartBtn>
      </div>
    </li>
  ));
  return (
    <>
      <ul className="productList">{productList}</ul>
    </>
  );
}
