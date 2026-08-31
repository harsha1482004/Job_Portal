import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../services/api";
import DashboardCard from "../components/DashboardCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function AdminDashboard() {

    const [tab, setTab] = useState("overview");

    const [stats, setStats] = useState(null);
    const [users, setUsers] = useState([]);
    const [jobs, setJobs] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchAll();
    }, []);

    const fetchAll = async () => {
        try {
            setLoading(true);
            setError("");

            const [statsRes, usersRes, jobsRes] = await Promise.all([
                api.get("/admin/dashboard"),
                api.get("/admin/users"),
                api.get("/admin/jobs")
            ]);

            setStats(statsRes.data);
            setUsers(usersRes.data.users || []);
            setJobs(jobsRes.data.jobs || []);
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to load admin data"
            );
        } finally {
            setLoading(false);
        }
    };

    const deleteUser = async (id) => {

        if (!window.confirm("Delete this user? This cannot be undone.")) {
            return;
        }

        try {
            await api.delete(`/admin/users/${id}`);
            setUsers((prev) => prev.filter((u) => u._id !== id));
            toast.success("User deleted");
        } catch (err) {
            toast.error(
                err.response?.data?.message || "Failed to delete user"
            );
        }
    };

    const deleteJob = async (id) => {

        if (!window.confirm("Delete this job posting? This cannot be undone.")) {
            return;
        }

        try {
            await api.delete(`/jobs/${id}`);
            setJobs((prev) => prev.filter((j) => j._id !== id));
            toast.success("Job deleted");
        } catch (err) {
            toast.error(
                err.response?.data?.message || "Failed to delete job"
            );
        }
    };

    if (loading) return <Loader />;

    if (error) return <ErrorMessage message={error} />;

    return (

        <div className="container">

            <h1>Admin Dashboard</h1>

            <div className="dashboard-cards">
                <DashboardCard title="Total Users" value={stats?.totalUsers ?? 0} />
                <DashboardCard title="Total Jobs" value={stats?.totalJobs ?? 0} />
                <DashboardCard title="Applications" value={stats?.totalApplications ?? 0} />
            </div>

            <div className="tabs">
                <button
                    className={`tab-btn ${tab === "overview" ? "active" : ""}`}
                    onClick={() => setTab("overview")}
                >
                    Users ({users.length})
                </button>
                <button
                    className={`tab-btn ${tab === "jobs" ? "active" : ""}`}
                    onClick={() => setTab("jobs")}
                >
                    Jobs ({jobs.length})
                </button>
            </div>

            {tab === "overview" && (
                <div className="admin-table-wrapper">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((u) => (
                                <tr key={u._id}>
                                    <td>{u.name}</td>
                                    <td>{u.email}</td>
                                    <td>
                                        <span className={`role-badge role-${u.role}`}>
                                            {u.role}
                                        </span>
                                    </td>
                                    <td>
                                        {u.role !== "admin" && (
                                            <button
                                                className="btn btn-outline btn-sm"
                                                onClick={() => deleteUser(u._id)}
                                            >
                                                Delete
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {tab === "jobs" && (
                <div className="admin-table-wrapper">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Company</th>
                                <th>Posted By</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {jobs.map((job) => (
                                <tr key={job._id}>
                                    <td>{job.title}</td>
                                    <td>{job.company}</td>
                                    <td>{job.createdBy?.name || "Unknown"}</td>
                                    <td>
                                        <button
                                            className="btn btn-outline btn-sm"
                                            onClick={() => deleteJob(job._id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

        </div>

    );
}

export default AdminDashboard;
