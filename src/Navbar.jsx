import cartIcon from "./assets/images/cart.svg";
import { Link } from "react-router-dom";

export function Navbar() {
  return (
    <>
      <nav className="navBar">
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/products">Products</Link>
          </li>
          <li>Spices</li>
          <li>
            <div>Search</div>
          </li>
          <li>Login</li>
          <li className="relative">
            <Link to="/cart">
              <img src={cartIcon} className="cartIcon" alt="cart-icon" />
              <span className="cartItemNumber"></span>
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
}
