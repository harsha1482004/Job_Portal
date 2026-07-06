import { useEffect, useState }
from "react";

import api
from "../services/api";

function SavedJobs() {

    const [jobs,setJobs] =
    useState([]);

    useEffect(() => {

        fetchJobs();

    }, []);

    const fetchJobs =
    async () => {

        const token =
        localStorage.getItem(
            "token"
        );

        const res =
        await api.get(
            "/jobs/saved",
            {
                headers:{
                    Authorization:
                    token
                }
            }
        );

        setJobs(res.data.jobs);

    };

    return (

        <div>

            <h1>
                Saved Jobs
            </h1>

            {
                jobs.map(job => (

                    <div
                        key={job._id}
                    >
                        <h3>
                            {job.title}
                        </h3>

                        <p>
                            {job.company}
                        </p>
                    </div>

                ))
            }

        </div>

    );

}

export default SavedJobs;