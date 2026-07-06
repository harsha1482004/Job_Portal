import { useState, useEffect } from "react";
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
    const [loading, setLoading] =useState(true);
    const [error, setError] = useState("");
    
    const [stats, setStats] = useState({
        totalJobs: 0,
        totalApplications: 0,
        totalInterviews: 0
    });

    const fetchInterviews = async () => {

        try {

            const token =
                localStorage.getItem(
                    "token"
                );

            const res =
                await api.get(
                    "/interviews/recruiter",
                    {
                        headers: {
                            Authorization: token
                        }
                    }
                );

            setInterviews(
                res.data.interviews || []
            );

            setStats(prev => ({
                ...prev,
                totalInterviews:
                    res.data.interviews?.length || 0
            }));

            setLoading(false);

        }

        catch (error) {

            console.log(error);

            setError(error.message);

            setLoading(false);

        }
        useEffect(() => {

            fetchInterviews();

        }, []);
    };


    const createJob = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const res = await api.post(
                "/jobs/create",
                {
                    title,
                    company,
                    location,
                    salary,
                    description
                },
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            alert("Job Created Successfully");

            console.log(res.data);

        } catch (error) {
            setError(
                error.message
            );

            setLoading(false);

            console.log(error);

            alert("Error Creating Job");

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

        <div>

            <h1>Recruiter Dashboard</h1>

            <input
                type="text"
                placeholder="Job Title"
                onChange={(e) =>
                    setTitle(e.target.value)
                }
            />

            <br /><br />

            <input
                type="text"
                placeholder="Company"
                onChange={(e) =>
                    setCompany(e.target.value)
                }
            />

            <br /><br />

            <input
                type="text"
                placeholder="Location"
                onChange={(e) =>
                    setLocation(e.target.value)
                }
            />

            <br /><br />

            <input
                type="number"
                placeholder="Salary"
                onChange={(e) =>
                    setSalary(e.target.value)
                }
            />

            <br /><br />

            <textarea
                placeholder="Description"
                onChange={(e) =>
                    setDescription(e.target.value)
                }
            />

            <br /><br />

            <button onClick={createJob}>
                Create Job
            </button>

            <div className="dashboard-cards">

                <div className="card">
                    <h3>Total Jobs</h3>
                    <p>{stats.totalJobs}</p>
                </div>

                <div className="card">
                    <h3>Applications</h3>
                    <p>{stats.totalApplications}</p>
                </div>

                <div className="card">
                    <h3>Interviews</h3>
                    <p>{stats.totalInterviews}</p>
                </div>

                <div>
                    Jobs Created
                </div>

                <div>
                    Applications
                </div>

                <div>
                    Accepted
                </div>

                <div>
                    Rejected
                </div>

                <DashboardCard
                    title="Jobs Created"
                    value="8"
                />

                <DashboardCard
                    title="Applications"
                    value="20"
                />

                <DashboardCard
                    title="Interviews"
                    value={
                        interviews.length
                    }
                />

                <h2>

                    Upcoming Interviews

                </h2>

                {
                    interviews.map(

                        interview => (

                            <div
                                key={
                                    interview._id
                                }
                            >

                                <h4>

                                    {
                                        interview.candidate
                                            ?.name
                                    }

                                </h4>

                                <p>

                                    {
                                        interview.date
                                    }

                                </p>

                                <p>

                                    {
                                        interview.time
                                    }

                                </p>

                            </div>

                        )

                    )
                }

            </div>

        </div>

    );
}

export default RecruiterDashboard;