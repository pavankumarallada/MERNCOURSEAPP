import { Link }from "react-router-dom";


function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <a href="/" className="navbar-brand">
          EduPlatform
        </a>

        <div>

            <Link
              to="/login"
              className=
              "btn btn-outline-light me-2"
            >
              Login
            </Link>

            <Link
              to="/register"
              className=
              "btn btn-warning"
            >
              Register
            </Link>

          </div>
      </div>
    </nav>
  );
}

export default Navbar;