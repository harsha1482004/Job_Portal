import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        Job Portal
      </Link>

      <div className="navbar-links">
        <Link to="/jobs">Jobs</Link>

        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn btn-primary btn-sm">
              Register
            </Link>
          </>
        )}

        {user?.role === "student" && (
          <>
            <Link to="/student-dashboard">Dashboard</Link>
            <Link to="/saved-jobs">Saved Jobs</Link>
            <Link to="/my-applications">My Applications</Link>
            <Link to="/my-interviews">Interviews</Link>
            <Link to="/notifications">Notifications</Link>
            <Link to="/profile">Profile</Link>
            <button className="btn btn-outline btn-sm" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}

        {user?.role === "recruiter" && (
          <>
            <Link to="/recruiter-dashboard">Dashboard</Link>
            <Link to="/schedule-interview">Schedule Interview</Link>
            <Link to="/profile">Profile</Link>
            <button className="btn btn-outline btn-sm" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}

        {user?.role === "admin" && (
          <>
            <Link to="/admin-dashboard">Admin Dashboard</Link>
            <Link to="/profile">Profile</Link>
            <button className="btn btn-outline btn-sm" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
