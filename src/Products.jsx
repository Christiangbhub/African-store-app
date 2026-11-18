import { useState } from "react";
import products from "./data/Products.json";
function Tag({ tagType }) {
  if (tagType === "In stock") {
    return <p className="stock">{tagType}</p>;
  }
  return <p className="tag">{tagType}</p>;
}

function CartBtn({ cartCount, addToCart, productId }) {
  const cart = (
    <button onClick={incrementCart} className="btn fw" id="cartBtn">
      Add to Cart
    </button>
  );
  const entry = cartCount.find((count) => productId === count.id);

  if (entry === undefined) {
    return cart;
  }

  function incrementCart() {
    addToCart(productId);
  }
  // function removeFromCart() {
  //   removeCartCount();
  //   removeFromTotal();
  // }

  const fullCart = (
    <div className="cart_container">
      <div className="subtractBtn">-</div>
      <button className="btn" id="cartBtn">
        {entry.count}
      </button>

      <div onClick={incrementCart} className="addBtn">
        +
      </div>
    </div>
  );
  return fullCart;
}

export function Products({ productList, cartCount, addToCart }) {
  const productsJsonList = productList.map((product) => (
    <li key={product.id}>
      <div className="products">
        <img src={product.image_url} alt="produce" />
        <h2>{product.name}</h2>
        <p>{product.type}</p>
        <Tag tagType={product.availability}></Tag>
        <p>
          <strong>${product.price}</strong>
        </p>

        <CartBtn
          // addToTotal={onAdd}
          // removeFromTotal={onRemove}
          cartCount={cartCount}
          addToCart={addToCart}
          // removeCartCount={removeCartCount}
          productId={product.id}
        ></CartBtn>
      </div>
    </li>
  ));
  return (
    <>
      <ul className="productList">{productsJsonList}</ul>
    </>
  );
}
