import { useState } from "react";
import { toast } from "react-toastify";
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

    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {

        setFormData({

            ...formData,
            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setSubmitting(true);

            const res = await api.post(
                "/interviews/schedule",
                formData
            );

            toast.success(res.data.message || "Interview Scheduled");

            setFormData({
                candidateId: "",
                jobId: "",
                date: "",
                time: "",
                mode: "Online",
                meetingLink: ""
            });

        }

        catch (err) {

            toast.error(
                err.response?.data?.message || "Failed to schedule interview"
            );

        } finally {
            setSubmitting(false);
        }

    };

    return (

        <div className="container">

            <div className="form-card">

                <h1>Schedule Interview</h1>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="candidateId"
                        placeholder="Candidate ID"
                        value={formData.candidateId}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="jobId"
                        placeholder="Job ID"
                        value={formData.jobId}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="mode"
                        value={formData.mode}
                        onChange={handleChange}
                    >
                        <option value="Online">Online</option>
                        <option value="Offline">Offline</option>
                    </select>

                    <input
                        type="text"
                        name="meetingLink"
                        placeholder="Meeting Link (optional)"
                        value={formData.meetingLink}
                        onChange={handleChange}
                    />

                    <button
                        className="btn btn-primary"
                        type="submit"
                        disabled={submitting}
                    >
                        {submitting ? "Scheduling..." : "Schedule"}
                    </button>

                </form>

            </div>

        </div>

    );

}

export default ScheduleInterview;
