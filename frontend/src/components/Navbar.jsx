import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px",
        background: "#f4f4f4",
      }}
    >
      <Link to="/">
        <h2>Job Portal</h2>
      </Link>

      <div>
        <Link to="/">Home</Link> <Link to="/jobs">Jobs</Link>{" "}
        {!user && (
          <>
            <Link to="/login">Login</Link> <Link to="/register">Register</Link>
          </>
        )}
        {user?.role === "student" && (
          <>
            <Link to="/student-dashboard">Dashboard</Link>{" "}
            <Link to="/my-interviews">Interviews</Link>{" "}
            <Link to="/profile">Profile</Link>{" "}
            <button onClick={logout}>Logout</button>
          </>
        )}
        {user?.role === "recruiter" && (
          <>
            <Link to="/recruiter-dashboard">Dashboard</Link>{" "}
            <Link to="/schedule-interview">Schedule Interview</Link>{" "}
            <Link to="/profile">Profile</Link>{" "}
            <button onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
