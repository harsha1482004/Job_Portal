import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function JobDetails() {

    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [applying, setApplying] = useState(false);

    useEffect(() => {
        fetchJob();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    const fetchJob = async () => {
        try {
            setLoading(true);
            setError("");

            const res = await api.get(`/jobs/${id}`);
            setJob(res.data.job);
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to load job"
            );
        } finally {
            setLoading(false);
        }
    };

    const applyJob = async () => {

        if (!user) {
            navigate("/login");
            return;
        }

        try {
            setApplying(true);

            await api.post(`/applications/apply/${id}`, {});

            toast.success("Applied Successfully");
        } catch (err) {
            toast.error(
                err.response?.data?.message || "Failed to apply"
            );
        } finally {
            setApplying(false);
        }
    };

    if (loading) return <Loader />;

    if (error) return <ErrorMessage message={error} />;

    if (!job) return <ErrorMessage message="Job not found" />;

    return (
        <div className="container">
            <div className="job-details-card">
                <h2>{job.title}</h2>
                <p className="job-details-company">{job.company}</p>
                <p className="job-details-meta">
                    {job.location} &middot; ₹{job.salary?.toLocaleString()}
                </p>
                <p className="job-details-description">{job.description}</p>

                {(!user || user.role === "student") && (
                    <button
                        className="btn btn-primary"
                        onClick={applyJob}
                        disabled={applying}
                    >
                        {applying ? "Applying..." : "Apply Now"}
                    </button>
                )}
            </div>
        </div>
    );
}

export default JobDetails;
