export function Cart({ cartItems, products }) {
  if (cartItems.length === 0) {
    return <p>Cart is empty</p>;
  }
  const cartId = cartItems.map((cart) => cart);
  console.log("cart ids", cartId);
  const check = (n, i) => {};

  const cart = products.filter((product) => {
    const newObj = cartItems.some((item) => item.productId === product.id);
    return newObj;
    // return { ...newObj, quantity: item.quantity };
  });
  console.log(cartItems);
  console.log(cart);

  //function to find cartQuantity
  const cartQuantity = (id) => {
    const check = cartItems.find((item) => item.productId === id);
    return check.quantity;
  };

  return (
    <>
      {cart.map((c) => (
        <div className="products">
          <img src={c.image_url} alt="produce" />
          <h2>{c.name}</h2>
          <p>{c.type}</p>
          <p>{c.availability}</p>
          <p>
            <strong>${c.price}</strong>
          </p>

          <p>{cartQuantity(c.id)}</p>

          <h2>Total: ${c.price * cartQuantity(c.id)}</h2>
        </div>
      ))}
    </>
  );
}
