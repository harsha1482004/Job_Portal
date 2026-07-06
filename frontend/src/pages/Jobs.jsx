import { useEffect, useState } from "react";
import api from "../services/api";

function Jobs() {

    const [jobs, setJobs] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [keyword,setKeyword] = useState("");
    const [page,setPage] = useState(1);

    useEffect(() => {
        fetchJobs();
    }, [keyword]);

    const fetchJobs = async () => {

        try {

            const res =
                await api.get(
                    `/jobs?keyword=${keyword}`
                );

            setJobs(res.data.jobs);

        } catch (err) {

            setError(
                "Failed to Load Jobs"
            );

        } finally {

            setLoading(false);

        }

    };

    if (loading) {

        return <h2>Loading Jobs...</h2>;

    }

    if (error) {

        return <h2>{error}</h2>;

    }

    const saveJob = async (jobId) => {

            const token =
                localStorage.getItem(
                    "token"
                );

            await api.post(
                `/jobs/save/${jobId}`,
                {},
                {
                    headers: {
                        Authorization:token
                    }
                }
            );

            alert("Saved");
        };

    return (

        <div>

            <h1>Jobs</h1>

            <input
                placeholder="Search Jobs"
                value={keyword}
                onChange={(e) =>
                    setKeyword(
                        e.target.value
                    )}
            />

            {
                jobs.map(job => (

                    <div key={job._id}>

                        <h3>{job.title}</h3>

                        <p>{job.company}</p>

                        <button onClick={() => saveJob(job._id)}>
                            Save Job
                        </button>

                        <button
                            onClick={() =>
                                setPage(page - 1)}
                        >
                            Previous
                        </button>

                        <button
                            onClick={() =>
                                setPage(page + 1)}
                        >
                            Next
                        </button>

                    </div>

                ))
            }

        </div>

    );
}

export default Jobs;