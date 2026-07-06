import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

function JobDetails() {

    const { id } = useParams();

    const [job, setJob] = useState(null);

    useEffect(() => {
        fetchJob();
    }, []);

    const fetchJob = async () => {

        const res = await api.get(`/jobs/${id}`);

        setJob(res.data.job);
    };

    if (!job) return <h2>Loading...</h2>;

    return (
        <div>
            <h2>{job.title}</h2>
            <p>{job.company}</p>
            <p>{job.location}</p>
            <p>{job.description}</p>
        </div>
    );
}

const applyJob = async () => {

    const token =
        localStorage.getItem("token");

    await api.post(
        `/applications/apply/${id}`,
        {},
        {
            headers: {
                Authorization: token
            }
        }
    );

    alert("Applied Successfully");
};

<button onClick={applyJob}> Apply Now </button>

export default JobDetails;