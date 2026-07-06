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

                setLoading(true);

            }

            catch (error) {
                setError(
                    error.message
                );

                setLoading(false);
                console.log(error);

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

            <h1>

                My Interviews

            </h1>

            {

                interviews.map(

                    (interview) => (

                        <div
                            key={
                                interview._id
                            }
                        >

                            <h3>

                                {
                                    interview.job
                                        ?.title
                                }

                            </h3>

                            <p>

                                Date:
                                {
                                    interview.date
                                }

                            </p>

                            <p>

                                Time:
                                {
                                    interview.time
                                }

                            </p>

                            <p>

                                Mode:
                                {
                                    interview.mode
                                }

                            </p>

                            {

                                interview.meetingLink && (

                                    <a
                                        href={
                                            interview.meetingLink
                                        }
                                        target="_blank"
                                        rel="noreferrer"
                                    >

                                        Join Meeting

                                    </a>

                                )

                            }

                        </div>

                    )

                )

            }

        </div>

    );

}

export default MyInterviews;