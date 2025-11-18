import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <style>{`
        .bg-color {
          background-color: black;
        }
      `}</style>

      <nav className="navbar navbar-expand-lg navbar-dark shadow-sm bg-color">
        <div className="container">

          {/* Logo */}
          <Link className="navbar-brand fw-bold fs-4" to="/">
            📝 MyBlog
          </Link>

          {/* Mobile Toggle */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Menu Items */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">

              <li className="nav-item">
                <Link className="nav-link" to="/">
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/add-post">
                  Add Post
                </Link>
              </li>

            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
