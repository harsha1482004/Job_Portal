import {
    useState
}
from "react";

import api
from "../services/api";

import {
    toast
}
from "react-toastify";

function EditProfile() {

    const [formData,
        setFormData] =
        useState({

            name: "",

            skills: "",

            resume: ""

        });

    const handleChange =
    (e) => {

        setFormData({

            ...formData,

            [e.target.name]:
            e.target.value

        });

    };

    const handleSubmit =
    async (e) => {

        e.preventDefault();

        try {

            const token =
            localStorage.getItem(
                "token"
            );

            await api.put(

                "/users/profile",

                formData,

                {
                    headers: {
                        Authorization:
                        `Bearer ${token}`
                    }
                }

            );

            toast.success(
                "Profile Updated"
            );

        }

        catch (error) {

            toast.error(
                error.message
            );

        }

    };

    return (

        <div>

            <h1>

                Edit Profile

            </h1>

            <form
                onSubmit={
                    handleSubmit
                }
            >

                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    onChange={
                        handleChange
                    }
                />

                <br />

                <input
                    type="text"
                    name="skills"
                    placeholder="Skills"
                    onChange={
                        handleChange
                    }
                />

                <br />

                <input
                    type="text"
                    name="resume"
                    placeholder="Resume URL"
                    onChange={
                        handleChange
                    }
                />

                <br />

                <button>

                    Update

                </button>

            </form>

        </div>

    );

}

export default EditProfile;