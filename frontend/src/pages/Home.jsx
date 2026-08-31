import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Home() {

    const { user } = useContext(AuthContext);

    return (
        <div className="hero">
            <div className="hero-content">
                <h1>Find your next opportunity</h1>

                <p>
                    Search jobs, apply in a click, and track your
                    interviews all in one place.
                </p>

                <div className="hero-actions">
                    <Link className="btn btn-primary" to="/jobs">
                        Browse Jobs
                    </Link>

                    {!user && (
                        <>
                            <Link className="btn btn-secondary" to="/register">
                                Get Started
                            </Link>
                            <Link className="btn btn-outline" to="/login">
                                Login
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
