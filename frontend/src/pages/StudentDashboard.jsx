import DashboardCard from "../components/DashboardCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

import { useState, useEffect } from "react";

import api from "../services/api";

function StudentDashboard() {

    const [interviews, setInterviews] = useState([]);
    const [savedJobsCount, setSavedJobsCount] = useState(0);
    const [applicationsCount, setApplicationsCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            setError("");

            const [interviewsRes, applicationsRes, savedJobsRes] =
                await Promise.all([
                    api.get("/interviews/my"),
                    api.get("/applications/my-applications"),
                    api.get("/jobs/saved")
                ]);

            setInterviews(interviewsRes.data.interviews || []);
            setApplicationsCount(
                applicationsRes.data.applications?.length || 0
            );
            setSavedJobsCount(savedJobsRes.data.jobs?.length || 0);
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to load dashboard"
            );
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <Loader />;

    if (error) return <ErrorMessage message={error} />;

    return (

        <div className="container">

            <h1>Student Dashboard</h1>

            <div className="dashboard-cards">

                <DashboardCard
                    title="Applied Jobs"
                    value={applicationsCount}
                />

                <DashboardCard
                    title="Saved Jobs"
                    value={savedJobsCount}
                />

                <DashboardCard
                    title="Interviews"
                    value={interviews.length}
                />

            </div>

            <h2>Upcoming Interviews</h2>

            {interviews.length === 0 && (
                <p className="empty-state">No interviews scheduled yet.</p>
            )}

            {
                interviews.map(
                    interview => (
                        <div className="list-item" key={interview._id}>
                            <h4>{interview.job?.title}</h4>
                            <p>{interview.date}</p>
                            <p>{interview.time}</p>
                        </div>
                    )
                )
            }

        </div>

    );

}

export default StudentDashboard;
