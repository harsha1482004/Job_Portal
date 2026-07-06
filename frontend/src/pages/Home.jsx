import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div>
            <h1>Welcome to Job Portal</h1>

            <p>
                Find Jobs, Apply Jobs,
                Schedule Interviews
            </p>

            <Link to="/jobs">
                Browse Jobs
            </Link>

            <br /><br />

            <Link to="/login">
                Login
            </Link>

            <br /><br />

            <Link to="/register">
                Register
            </Link>
        </div>
    );
}