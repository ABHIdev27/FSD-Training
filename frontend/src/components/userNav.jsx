import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { userContext } from "../context/globalContext";

function Navbar() {
  const navigate = useNavigate();
  const { userName, logout } = useContext(userContext);

  const handleLogout = () => {
    logout();
    navigate("/"); // Redirect to login page after logout
  };

  return (
    <nav className="navbar navbar-expand-md bg-warning navbar-light">
      <button className="navbar-toggler" data-toggle="collapse" data-target="#myNav">
        <span className="navbar-toggler-icon"></span>
      </button>

      <Link to="#" className="navbar-brand">
        <img src="/images/python.png" />
      </Link>

      <div className="collapse navbar-collapse" id="myNav">
        <ul className="navbar-nav">
          <li className="nav-item">
            <Link className="nav-link" to="/userDash/home">Home</Link>

          </li>
          <li><Link className="nav-link" to="/userDash/task">Task</Link>
          </li>
          <li className="nav-item dropdown">
            <Link className="nav-link dropdown-toggle" to="#" data-toggle="dropdown">Hook Demo</Link>
            <div className="dropdown-menu">
              <Link className="dropdown-item" to="/hook1">Hook Demo 1</Link>
            </div>
          </li>
        </ul>
        <span className="navbar-text ml-auto">
          Welcome <b>{userName}</b>
          <button className="btn btn-sm btn-danger" onClick={handleLogout}>Logout</button>
        </span>
      </div>
    </nav>
  );
}

export default Navbar;