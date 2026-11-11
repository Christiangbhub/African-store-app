import products from "./data/Products.json";
function Tag({ tagType }) {
  if (tagType === "In stock") {
    return <p className="stock">{tagType}</p>;
  }
  return <p className="tag">{tagType}</p>;
}

function CartBtn() {
  const cart = (
    <div className="cart_container">
      <div className="subtractBtn">-</div>
      <button className="btn">Add to Cart</button>
      <div className="addBtn">+</div>
    </div>
  );
  return cart;
}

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
      <CartBtn></CartBtn>
    </div>
  </li>
));

export function Products() {
  return (
    <>
      <p>Products page</p>

      <ul className="productList">{productList}</ul>
    </>
  );
}
