import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import JobCard from "../components/JobCard";

function Jobs() {

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [keyword, setKeyword] = useState("");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        fetchJobs();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [keyword, page]);

    // Reset back to page 1 whenever the search term changes, otherwise
    // a user searching from page 3 could land on an empty results page.
    useEffect(() => {
        setPage(1);
    }, [keyword]);

    const fetchJobs = async () => {

        try {

            setLoading(true);
            setError("");

            const res = await api.get(
                `/jobs?keyword=${encodeURIComponent(keyword)}&page=${page}`
            );

            setJobs(res.data.jobs);
            setTotalPages(res.data.totalPages || 1);

        } catch (err) {

            setError("Failed to Load Jobs");

        } finally {

            setLoading(false);

        }

    };

    const saveJob = async (jobId) => {

        try {
            await api.post(`/jobs/save/${jobId}`, {});
            toast.success("Job Saved");
        } catch (err) {
            toast.error(
                err.response?.data?.message || "Failed to save job"
            );
        }
    };

    return (

        <div className="container">

            <h1>Jobs</h1>

            <input
                className="search-input"
                placeholder="Search Jobs by title..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
            />

            {loading && <Loader />}

            {!loading && error && <ErrorMessage message={error} />}

            {!loading && !error && jobs.length === 0 && (
                <p className="empty-state">No jobs found.</p>
            )}

            {!loading && !error && (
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
                                    onClick={() => saveJob(job._id)}
                                >
                                    Save Job
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {!loading && !error && jobs.length > 0 && (
                <div className="pagination">
                    <button
                        className="btn btn-outline"
                        onClick={() => setPage((p) => Math.max(p - 1, 1))}
                        disabled={page <= 1}
                    >
                        Previous
                    </button>

                    <span>Page {page} of {totalPages}</span>

                    <button
                        className="btn btn-outline"
                        onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                        disabled={page >= totalPages}
                    >
                        Next
                    </button>
                </div>
            )}

        </div>

    );
}

export default Jobs;
