import { useState } from "react";
import api from "../services/api";

function ScheduleInterview() {

    const [formData, setFormData] = useState({

        candidateId: "",
        jobId: "",
        date: "",
        time: "",
        mode: "Online",
        meetingLink: ""

    });

    const handleChange = (e) => {

        setFormData({

            ...formData,
            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const token =
                localStorage.getItem("token");

            const res =
                await api.post(

                    "/interviews/schedule",

                    formData,

                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );

            alert(res.data.message);

        }

        catch (error) {

            console.log(error);

        }

    };

    return (

        <div>

            <h1>Schedule Interview</h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="candidateId"
                    placeholder="Candidate ID"
                    onChange={handleChange}
                />

                <br />

                <input
                    type="text"
                    name="jobId"
                    placeholder="Job ID"
                    onChange={handleChange}
                />

                <br />

                <input
                    type="date"
                    name="date"
                    onChange={handleChange}
                />

                <br />

                <input
                    type="time"
                    name="time"
                    onChange={handleChange}
                />

                <br />

                <select
                    name="mode"
                    onChange={handleChange}
                >

                    <option>
                        Online
                    </option>

                    <option>
                        Offline
                    </option>

                </select>

                <br />

                <input
                    type="text"
                    name="meetingLink"
                    placeholder="Meeting Link"
                    onChange={handleChange}
                />

                <br />

                <button>

                    Schedule

                </button>

            </form>

        </div>

    );

}

export default ScheduleInterview;