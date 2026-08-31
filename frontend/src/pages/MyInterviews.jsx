import { useEffect, useState } from "react";

import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

import api from "../services/api";

function MyInterviews() {

    const [interviews, setInterviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchInterviews();
    }, []);

    const fetchInterviews = async () => {

        try {

            setLoading(true);
            setError("");

            const res = await api.get("/interviews/my");

            setInterviews(res.data.interviews || []);

        }

        catch (err) {
            // NOTE: this previously set loading(true) on success, which
            // meant the loader never went away even when the request
            // succeeded.
            setError(
                err.response?.data?.message || "Failed to load interviews"
            );
        } finally {
            setLoading(false);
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

            <h1>My Interviews</h1>

            {interviews.length === 0 && (
                <p className="empty-state">No interviews scheduled yet.</p>
            )}

            {
                interviews.map(
                    (interview) => (
                        <div className="list-item" key={interview._id}>

                            <h3>{interview.job?.title}</h3>

                            <p>Date: {interview.date}</p>

                            <p>Time: {interview.time}</p>

                            <p>Mode: {interview.mode}</p>

                            {interview.meetingLink && (
                                <a
                                    href={interview.meetingLink}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    Join Meeting
                                </a>
                            )}

                        </div>
                    )
                )
            }

        </div>

    );

}

export default MyInterviews;
