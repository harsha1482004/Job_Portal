import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function MyApplications() {

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            setLoading(true);
            setError("");

            const res = await api.get("/applications/my-applications");
            setApplications(res.data.applications || []);
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to load applications"
            );
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <Loader />;

    if (error) return <ErrorMessage message={error} />;

    return (

        <div className="container">

            <h1>My Applications</h1>

            {applications.length === 0 && (
                <p className="empty-state">
                    You haven't applied to any jobs yet.{" "}
                    <Link to="/jobs">Browse jobs</Link>
                </p>
            )}

            <div className="job-list">
                {applications.map((app) => (
                    <div className="list-item applicant-row" key={app._id}>
                        <div>
                            <h4>{app.job?.title || "Job no longer available"}</h4>
                            <p>{app.job?.company}</p>
                        </div>

                        <span className={`status-badge status-${app.status.toLowerCase()}`}>
                            {app.status}
                        </span>
                    </div>
                ))}
            </div>

        </div>

    );
}

export default MyApplications;
