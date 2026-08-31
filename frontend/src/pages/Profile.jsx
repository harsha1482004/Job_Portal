import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function Profile() {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getProfile();
    }, []);

    const getProfile = async () => {

        try {

            setLoading(true);
            setError("");

            const res = await api.get("/users/profile");

            setUser(res.data.user);

        } catch (err) {

            setError(
                err.response?.data?.message || "Failed to load profile"
            );

        } finally {
            setLoading(false);
        }

    };

    if (loading) return <Loader />;

    if (error) return <ErrorMessage message={error} />;

    return (

        <div className="container">

            <div className="form-card">

                <h1>My Profile</h1>

                <p><strong>Name:</strong> {user.name}</p>

                <p><strong>Email:</strong> {user.email}</p>

                <p><strong>Role:</strong> {user.role}</p>

                <p><strong>Education:</strong> {user.education || "Not set"}</p>

                <p><strong>Bio:</strong> {user.bio || "Not set"}</p>

                <p>
                    <strong>Skills:</strong>{" "}
                    {user.skills?.length ? user.skills.join(", ") : "Not set"}
                </p>

                <Link className="btn btn-secondary" to="/edit-profile">
                    Edit Profile
                </Link>

            </div>

        </div>

    );

}

export default Profile;
