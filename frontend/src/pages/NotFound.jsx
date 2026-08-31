import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div className="container not-found">
            <h1>404</h1>
            <h2>Page Not Found</h2>
            <Link className="btn btn-primary" to="/">Go Home</Link>
        </div>
    );
}

export default NotFound;
