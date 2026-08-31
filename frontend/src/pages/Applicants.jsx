import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

const STATUS_OPTIONS = ["Pending", "Accepted", "Rejected"];

function Applicants() {

    const { id } = useParams();

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingId, setUpdatingId] = useState(null);

    useEffect(() => {
        fetchApplicants();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    const fetchApplicants = async () => {
        try {
            setLoading(true);
            setError("");

            const res = await api.get(`/applications/applicants/${id}`);
            setApplications(res.data.applications || []);
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to load applicants"
            );
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (applicationId, status) => {
        try {
            setUpdatingId(applicationId);

            await api.put(`/applications/${applicationId}/status`, { status });

            setApplications((prev) =>
                prev.map((app) =>
                    app._id === applicationId ? { ...app, status } : app
                )
            );

            toast.success(`Application marked as ${status}`);
        } catch (err) {
            toast.error(
                err.response?.data?.message || "Failed to update status"
            );
        } finally {
            setUpdatingId(null);
        }
    };

    if (loading) return <Loader />;

    if (error) return <ErrorMessage message={error} />;

    return (

        <div className="container">

            <Link to="/recruiter-dashboard" className="back-link">
                &larr; Back to Dashboard
            </Link>

            <h1>Applicants</h1>

            {applications.length === 0 && (
                <p className="empty-state">No one has applied to this job yet.</p>
            )}

            <div className="job-list">
                {applications.map((app) => (
                    <div className="list-item applicant-row" key={app._id}>
                        <div>
                            <h4>{app.applicant?.name}</h4>
                            <p>{app.applicant?.email}</p>
                            {app.applicant?.resume && (
                                <a
                                    href={app.applicant.resume}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    View Resume
                                </a>
                            )}
                        </div>

                        <div className="applicant-status">
                            <span className={`status-badge status-${app.status.toLowerCase()}`}>
                                {app.status}
                            </span>

                            <select
                                value={app.status}
                                disabled={updatingId === app._id}
                                onChange={(e) => updateStatus(app._id, e.target.value)}
                            >
                                {STATUS_OPTIONS.map((s) => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                ))}
            </div>

        </div>

    );
}

export default Applicants;
