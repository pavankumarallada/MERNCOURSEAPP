function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <a href="/" className="navbar-brand">
          EduPlatform
        </a>

        <div>
          <button className="btn btn-outline-light">
            Login
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;