import cartIcon from "./assets/images/cart.svg";

export function Navbar({ totalCartItems }) {
  return (
    <>
      <div className="navBar">
        <ul>
          <li>Home</li>
          <li>Fruits</li>
          <li>Spices</li>
          <li>
            <div>Search</div>
          </li>
          <li>Login</li>
          <li className="relative">
            <img src={cartIcon} className="cartIcon" alt="cart-icon" />
            <span className="cartItemNumber">{totalCartItems}</span>
          </li>
        </ul>
      </div>
    </>
  );
}
