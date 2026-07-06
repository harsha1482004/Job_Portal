import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Profile() {

    const [user, setUser] = useState(null);

    useEffect(() => {

        getProfile();

    }, []);

   const getProfile = async () => {

    try {

        const token =
            localStorage.getItem("token");

        const res = await api.get(
            "/users/profile",
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

        setUser(res.data.user);

    } catch (error) {

        console.log(error);

    }

};

    if (!user) {

        return <h2>Loading...</h2>;

    }

    return (

        <div>

            <h1>My Profile</h1>

            <h3>Name: {user.name}</h3>

            <h3>Email: {user.email}</h3>

            <h3>Role: {user.role}</h3>

            <h3>Education: {user.education}</h3>

            <h3>Bio: {user.bio}</h3>

            <h3>
                Skills:
                {
                    user.skills?.join(", ")
                }
            </h3>

            <Link to="/edit-profile">
                Edit Profile
            </Link>

        </div>

    );

}

export default Profile;