import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container-fluid d-flex align-items-center">
        {/* Left */}
        <Link className="navbar-brand me-3" to="/">
          Full Stack Application
        </Link>

        {/* Middle scrolling text */}
        <div style={{ flex: 1, overflow: "hidden" }}>
          <marquee
            behavior="scroll"
            direction="left"
            scrollAmount="5"
            style={{
              color: "white",
              fontWeight: "bold",
              fontSize: "1.05rem",
              letterSpacing: "1px",
            }}
          >
            ✨ User Management System ✨
          </marquee>
        </div>

        {/* Right */}
        <Link className="btn btn-outline-light ms-3" to="/adduser">
          Add User
        </Link>
      </div>
    </nav>
  );
}
