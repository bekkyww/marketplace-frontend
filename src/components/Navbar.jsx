import { Link } from "react-router-dom";
<Link to="/cart" style={{ marginLeft: "10px" }}>Cart</Link>

function Navbar() {
  return (
    <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
      <Link to="/products" style={{ marginRight: "10px" }}>Products</Link>
      <Link to="/login">Login</Link>
      <Link to="/cart" style={{ marginLeft: "10px" }}>Cart</Link>
    </nav>
  );
}

export default Navbar;
