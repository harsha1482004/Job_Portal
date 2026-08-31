import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import DashboardCard from "../components/DashboardCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

import api from "../services/api";

function RecruiterDashboard() {

    const [title, setTitle] = useState("");
    const [company, setCompany] = useState("");
    const [location, setLocation] = useState("");
    const [salary, setSalary] = useState("");
    const [description, setDescription] = useState("");
    const [interviews, setInterviews] = useState([]);
    const [myJobs, setMyJobs] = useState([]);
    const [creating, setCreating] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // NOTE: previously the useEffect that kicks this off was nested
    // *inside* fetchInterviews itself, so it never actually ran on
    // mount and this page was stuck on the loading spinner forever.
    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {

        try {

            setLoading(true);
            setError("");

            const [interviewsRes, jobsRes] = await Promise.all([
                api.get("/interviews/recruiter"),
                api.get("/jobs/my-jobs")
            ]);

            setInterviews(interviewsRes.data.interviews || []);
            setMyJobs(jobsRes.data.jobs || []);

        }

        catch (err) {
            setError(
                err.response?.data?.message || "Failed to load dashboard"
            );
        }

        finally {
            setLoading(false);
        }
    };

    const deleteJob = async (jobId) => {

        if (!window.confirm("Delete this job posting? This cannot be undone.")) {
            return;
        }

        try {
            await api.delete(`/jobs/${jobId}`);
            setMyJobs((prev) => prev.filter((job) => job._id !== jobId));
            toast.success("Job Deleted");
        } catch (err) {
            toast.error(
                err.response?.data?.message || "Failed to delete job"
            );
        }
    };

    const createJob = async (e) => {

        e.preventDefault();

        if (!title || !company || !location || !salary || !description) {
            toast.error("Please fill in all fields");
            return;
        }

        try {

            setCreating(true);

            await api.post("/jobs/create", {
                title,
                company,
                location,
                salary,
                description
            });

            toast.success("Job Created Successfully");

            setTitle("");
            setCompany("");
            setLocation("");
            setSalary("");
            setDescription("");

            fetchDashboardData();

        } catch (err) {

            toast.error(
                err.response?.data?.message || "Error Creating Job"
            );

        } finally {
            setCreating(false);
        }

    };

    if (loading) {
        return <Loader />;
    }

    if (error) {
        return (
            <ErrorMessage
                message={error}
            />
        );
    }

    return (

        <div className="container">

            <h1>Recruiter Dashboard</h1>

            <div className="dashboard-cards">

                <DashboardCard
                    title="Jobs Posted"
                    value={myJobs.length}
                />

                <DashboardCard
                    title="Interviews"
                    value={interviews.length}
                />

            </div>

            <div className="form-card">

                <h2>Post a New Job</h2>

                <form onSubmit={createJob}>

                    <input
                        type="text"
                        placeholder="Job Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    <input
                        type="text"
                        placeholder="Company"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                    />

                    <input
                        type="text"
                        placeholder="Location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                    />

                    <input
                        type="number"
                        placeholder="Salary"
                        value={salary}
                        onChange={(e) => setSalary(e.target.value)}
                    />

                    <textarea
                        placeholder="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                    <button
                        className="btn btn-primary"
                        type="submit"
                        disabled={creating}
                    >
                        {creating ? "Creating..." : "Create Job"}
                    </button>

                </form>

            </div>

            <h2>Your Job Postings</h2>

            {myJobs.length === 0 && (
                <p className="empty-state">You haven't posted any jobs yet.</p>
            )}

            {myJobs.map((job) => (
                <div className="list-item job-manage-row" key={job._id}>
                    <div>
                        <h4>{job.title}</h4>
                        <p>{job.location} &middot; ₹{job.salary?.toLocaleString()}</p>
                    </div>
                    <div className="job-card-actions">
                        <Link
                            className="btn btn-outline btn-sm"
                            to={`/jobs/${job._id}/applicants`}
                        >
                            View Applicants
                        </Link>
                        <Link
                            className="btn btn-outline btn-sm"
                            to={`/edit-job/${job._id}`}
                        >
                            Edit
                        </Link>
                        <button
                            className="btn btn-outline btn-sm"
                            onClick={() => deleteJob(job._id)}
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}

            <h2>Upcoming Interviews</h2>

            {interviews.length === 0 && (
                <p className="empty-state">No interviews scheduled yet.</p>
            )}

            {
                interviews.map(
                    interview => (
                        <div className="list-item" key={interview._id}>
                            <h4>{interview.candidate?.name}</h4>
                            <p>{interview.date}</p>
                            <p>{interview.time}</p>
                        </div>
                    )
                )
            }

        </div>

    );
}

export default RecruiterDashboard;
