import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import JobCard from "../components/JobCard";

function SavedJobs() {

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            setLoading(true);
            setError("");

            const res = await api.get("/jobs/saved");
            setJobs(res.data.jobs || []);
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to load saved jobs"
            );
        } finally {
            setLoading(false);
        }
    };

    const unsaveJob = async (jobId) => {
        try {
            await api.delete(`/jobs/save/${jobId}`);
            setJobs((prev) => prev.filter((job) => job._id !== jobId));
            toast.success("Removed from saved jobs");
        } catch (err) {
            toast.error("Failed to remove job");
        }
    };

    if (loading) return <Loader />;

    if (error) return <ErrorMessage message={error} />;

    return (

        <div className="container">

            <h1>Saved Jobs</h1>

            {jobs.length === 0 && (
                <p className="empty-state">You haven't saved any jobs yet.</p>
            )}

            <div className="job-list">
                {jobs.map(job => (
                    <div className="job-card" key={job._id}>
                        <JobCard job={job} />
                        <div className="job-card-actions">
                            <Link
                                className="btn btn-secondary"
                                to={`/jobs/${job._id}`}
                            >
                                View Details
                            </Link>
                            <button
                                className="btn btn-outline"
                                onClick={() => unsaveJob(job._id)}
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>

        </div>

    );

}

export default SavedJobs;
