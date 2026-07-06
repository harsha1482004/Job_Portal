import DashboardCard from "../components/DashboardCard";

import { useState, useEffect } from "react";

import api from "../services/api";

function StudentDashboard() {
    
    const [interviews,setInterviews] = useState([]);

    useEffect(() => { fetchInterviews();}, []);

    return (

        <div>

            <h1>

                Student Dashboard

            </h1>

            <DashboardCard
                title="Applied Jobs"
                value="10"
            />

            <DashboardCard
                title="Saved Jobs"
                value="5"
            />

            <DashboardCard
                title="Interviews"
                value="2"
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
                                    interview.job
                                        ?.title
                                }

                            </h4>

                            <p>

                                {interview.date}

                            </p>

                            <p>

                                {interview.time}

                            </p>

                        </div>

                    )

                )
            }

        </div>

    );

}

const fetchInterviews =
async () => {

    try {

        const token =
            localStorage.getItem(
                "token"
            );

        const res =
            await api.get(

                "/interviews/my",

                {
                    headers: {
                        Authorization:
                        `Bearer ${token}`
                    }
                }

            );

        setInterviews(
            res.data.interviews
        );

    }

    catch (error) {

        console.log(error);

    }

};

export default StudentDashboard;