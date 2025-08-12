import { Link } from "react-router-dom";

function Header() {
  return (
    <>
      <Link to="/signup">SignUp</Link>
      <Link to="/login">Login</Link>
      <Link to="/dropdown">Drop Down</Link>
      <Link to="/fetch">Api-Fetch</Link>
    </>
  );
}

export default Header;
