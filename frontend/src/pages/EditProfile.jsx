import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";

import { toast } from "react-toastify";

function EditProfile() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        skills: "",
        bio: "",
        education: "",
        resume: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // NOTE: previously this form always started blank instead of being
    // pre-filled with the user's existing profile, so any field left
    // empty on submit would silently overwrite (erase) the saved value.
    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await api.get("/users/profile");
            const user = res.data.user;

            setFormData({
                name: user.name || "",
                skills: (user.skills || []).join(", "),
                bio: user.bio || "",
                education: user.education || "",
                resume: user.resume || ""
            });
        } catch (err) {
            toast.error("Failed to load your profile");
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

            await api.put("/users/profile", formData);

            toast.success("Profile Updated");

            navigate("/profile");

        }

        catch (error) {

            toast.error(
                error.response?.data?.message || "Failed to update profile"
            );

        } finally {
            setSaving(false);
        }

    };

    if (loading) {
        return <p className="empty-state">Loading...</p>;
    }

    return (

        <div className="container">

            <div className="form-card">

                <h1>Edit Profile</h1>

                <form onSubmit={handleSubmit}>

                    <label>Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleChange}
                    />

                    <label>Skills (comma separated)</label>
                    <input
                        type="text"
                        name="skills"
                        placeholder="e.g. React, Node.js, MongoDB"
                        value={formData.skills}
                        onChange={handleChange}
                    />

                    <label>Bio</label>
                    <textarea
                        name="bio"
                        placeholder="A short bio about yourself"
                        value={formData.bio}
                        onChange={handleChange}
                    />

                    <label>Education</label>
                    <input
                        type="text"
                        name="education"
                        placeholder="e.g. B.E. Computer Science"
                        value={formData.education}
                        onChange={handleChange}
                    />

                    <label>Resume URL</label>
                    <input
                        type="text"
                        name="resume"
                        placeholder="Resume URL"
                        value={formData.resume}
                        onChange={handleChange}
                    />

                    <button
                        className="btn btn-primary"
                        type="submit"
                        disabled={saving}
                    >
                        {saving ? "Saving..." : "Update"}
                    </button>

                </form>

            </div>

        </div>

    );

}

export default EditProfile;
