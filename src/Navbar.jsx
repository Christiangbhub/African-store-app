import cartIcon from "./assets/images/cart.svg";
import { Link } from "react-router-dom";

export function Navbar({ count }) {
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

          <li className="relative">
            <Link to="/cart">
              <img src={cartIcon} className="cartIcon" alt="cart-icon" />
              <span className="cartItemNumber">{count === 0 ? "" : count}</span>
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
}
