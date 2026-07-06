import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Register() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("student");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleRegister = async () => {

        try {

            setLoading(true);
            setError("");

            await api.post("/users/register", {
                name,
                email,
                password,
                role
            });

            alert("Registration Successful");

            navigate("/login");

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Registration Failed"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div>

            <h1>Register</h1>

            {error && <p>{error}</p>}

            <input
                type="text"
                placeholder="Name"
                onChange={(e) =>
                    setName(e.target.value)
                }
            />

            <br /><br />

            <input
                type="email"
                placeholder="Email"
                onChange={(e) =>
                    setEmail(e.target.value)
                }
            />

            <br /><br />

            <input
                type="password"
                placeholder="Password"
                onChange={(e) =>
                    setPassword(e.target.value)
                }
            />

            <br /><br />

            <select
                onChange={(e) =>
                    setRole(e.target.value)
                }
            >
                <option value="student">
                    Student
                </option>

                <option value="recruiter">
                    Recruiter
                </option>
            </select>

            <br /><br />

            <button
                onClick={handleRegister}
                disabled={loading}
            >
                {
                    loading
                        ? "Registering..."
                        : "Register"
                }
            </button>

        </div>

    );
}

export default Register;