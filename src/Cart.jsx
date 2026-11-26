import { useState } from "react";

export function Cart({ cartItems, products, count, setCount }) {
  function CartMenu({ id, quantity, setCount }) {
    //function to find cartQuantity

    const addCartQty = () => {
      setCount((count) => count + 1);
      const check = cartItems.find((item) => item.productId === id);
      if (check !== undefined) {
        check.quantity += 1;
      }
    };
    const subtractCartQty = () => {
      setCount((count) => count - 1);
      const check = cartItems.find((item) => item.productId === id);
      if (check !== undefined) {
        check.quantity -= 1;
      }
    };

    return (
      <div className="flex">
        <button onClick={subtractCartQty} className="btn subtractBtn">
          -
        </button>
        <span className="fw">{quantity}</span>
        <button onClick={addCartQty} className="btn addBtn">
          +
        </button>
      </div>
    );
  }

  const cartQuantity = (id) => {
    const check = cartItems.find((item) => item.productId === id);
    return check.quantity;
  };
  if (cartItems.length === 0 || count === 0) {
    return <p>Cart is empty</p>;
  }
  const cart = products.filter((product) => {
    const newObj = cartItems.some((item) => item.productId === product.id);
    return newObj;
  });

  const [items, setItems] = useState(cart);

  const removeItemFromCart = (id, quantity) => {
    console.log("Id", id);
    // console.log("cart", cart)
    setItems(items.filter((c) => c.id !== id));
    setCount((count) => count - quantity);

    const check = cartItems.find((item) => item.productId === id);
    if (check !== undefined) {
      check.quantity -= quantity;
    }
  };

  const display = items.map((item) => {
    if (cartQuantity(item.id) === 0) {
      return;
    }
    return (
      <div className="grid_container">
        <div className="left">
          {" "}
          <div className="products">
            <span
              onClick={() => removeItemFromCart(item.id, cartQuantity(item.id))}
              className="deleteItem"
            >
              🗑️
            </span>
            <img src={item.image_url} alt="produiteme" />
            <h2>{item.name}</h2>
            <p>{item.type}</p>
            <p>{item.availability}</p>
            <p>
              <strong>${item.price}</strong>
            </p>

            {/* <p>Qty: {menu(cartQuantity(c.id))}</p> */}
            <CartMenu
              id={item.id}
              quantity={cartQuantity(item.id)}
              setCount={setCount}
            ></CartMenu>

            <strong>
              Total: ${(item.price * cartQuantity(item.id)).toFixed(2)}
            </strong>
          </div>
        </div>
        <div className="right">
          <p>Subtotal</p>
          <h2>{item.price}</h2>
          <button>Checkout</button>
        </div>
      </div>
    );
  });

  return <>{display}</>;
}
