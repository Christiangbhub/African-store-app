import cartIcon from "./assets/images/cart.svg";
import { Link } from "react-router-dom";

export function Navbar({ count, setSearch }) {
  const handleUserInput = (e) => {
    setSearch(e.target.value);
  };
  return (
    <>
      <nav className="navBar">
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            {/* write functon to update the state */}
            <input
              onChange={handleUserInput}
              type="text"
              className="searchBox"
              placeholder="search for items"
            />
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
