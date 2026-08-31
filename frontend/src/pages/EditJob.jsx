import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";
import Loader from "../components/Loader";

function EditJob() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        company: "",
        location: "",
        salary: "",
        description: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchJob();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    const fetchJob = async () => {
        try {
            const res = await api.get(`/jobs/${id}`);
            const job = res.data.job;

            setFormData({
                title: job.title || "",
                company: job.company || "",
                location: job.location || "",
                salary: job.salary || "",
                description: job.description || ""
            });
        } catch (err) {
            toast.error("Failed to load job");
            navigate("/recruiter-dashboard");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);

            await api.put(`/jobs/${id}`, formData);

            toast.success("Job Updated");
            navigate("/recruiter-dashboard");
        } catch (err) {
            toast.error(
                err.response?.data?.message || "Failed to update job"
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <Loader />;

    return (

        <div className="container">

            <div className="form-card">

                <h1>Edit Job</h1>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="title"
                        placeholder="Job Title"
                        value={formData.title}
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        name="company"
                        placeholder="Company"
                        value={formData.company}
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        name="location"
                        placeholder="Location"
                        value={formData.location}
                        onChange={handleChange}
                    />

                    <input
                        type="number"
                        name="salary"
                        placeholder="Salary"
                        value={formData.salary}
                        onChange={handleChange}
                    />

                    <textarea
                        name="description"
                        placeholder="Description"
                        value={formData.description}
                        onChange={handleChange}
                    />

                    <button
                        className="btn btn-primary"
                        type="submit"
                        disabled={saving}
                    >
                        {saving ? "Saving..." : "Save Changes"}
                    </button>

                </form>

            </div>

        </div>

    );
}

export default EditJob;
