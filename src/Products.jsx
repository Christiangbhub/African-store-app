import { useState } from "react";

function ProductBtn({ cartCount, id, setProductItems, productItems }) {
  const starterCount = productItems.find((item) => item.productId === id);
  const [count, setCount] = useState(starterCount ? starterCount.quantity : 0); //each product has their own count
  // console.log(productItems);

  console.log("count: ", count);
  const addToCartBtn = (
    <button className="btn fw" onClick={increment}>
      Add to cart
    </button>
  );

  const fullCartBtn = (
    <div className="flex">
      <button onClick={decrement} className="btn subtractBtn">
        -
      </button>
      <span className="fw">{count}</span>
      <button onClick={increment} className="btn addBtn">
        +
      </button>
    </div>
  );

  if (count === 0) {
    return addToCartBtn;
  } else {
    return fullCartBtn;
  }

  function increment() {
    cartCount((count) => count + 1); //set the totalcount use the previous value each time then add 1
    setCount(count + 1); //update the count value on later render
    productDetailAdd();
  }
  function decrement() {
    cartCount((count) => count - 1); //set the totalcount use the previous value each time then add 1
    setCount(count - 1); //update the count value on later render
    productDetailSubtract();
  }
  function productDetailAdd() {
    // console.log(productItems);
    const existingProduct = productItems.find((item) => item.productId === id);
    // console.log(id);

    const product = {
      productId: id,
      quantity: count + 1,
    };

    // console.log("existing", existingProduct);
    if (existingProduct !== undefined) {
      existingProduct.quantity += 1;
    } else {
      setProductItems((oldCart) => {
        return [...oldCart, product];
      });
    }
  }

  function productDetailSubtract() {
    console.log(productItems);
    const existingProduct = productItems.find((item) => item.productId === id);
    console.log(id);

    const product = {
      productId: id,
      quantity: count - 1,
    };

    // console.log("existing", existingProduct);
    if (existingProduct !== undefined) {
      existingProduct.quantity -= 1;
    } else {
      setProductItems((oldCart) => {
        return [...oldCart, product];
      });
    }
  }
}

export function Products({ products, onAdd, updateCart, cart }) {
  const productList = products.map((product) => (
    <ul>
      <li key={product.id}>
        <div className="products">
          <img src={product.image_url} alt="produce" />
          <h2>{product.name}</h2>
          <p>{product.type}</p>
          <p>{product.availability}</p>
          <p>
            <strong>${product.price}</strong>
          </p>
          <ProductBtn
            cartCount={onAdd}
            id={product.id}
            setProductItems={updateCart}
            productItems={cart}
          ></ProductBtn>
        </div>
      </li>
    </ul>
  ));
  return (
    <>
      <div className="productList">{productList}</div>
    </>
  );
}
