import { useState, useContext } from "react";
import {AuthContext} from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { login } = useContext(AuthContext);


    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async () => {

        try {

            setLoading(true);
            setError("");

            const res = await api.post(
                "/users/login",
                {
                    email,
                    password
                }
            );

            login(res.data.user, res.data.token);

            if (res.data.user.role === "student") {
              navigate("/student-dashboard");
            } else if (res.data.user.role === "recruiter") {
              navigate("/recruiter-dashboard");
            }

            console.log(res.data);

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Login Failed"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div>

            {error && <p>{error}</p>}

            <input
                placeholder="Email"
                onChange={(e) =>
                    setEmail(e.target.value)
                }
            />

            <input
                type="password"
                placeholder="Password"
                onChange={(e) =>
                    setPassword(e.target.value)
                }
            />

            <button
                onClick={handleLogin}
                disabled={loading}
            >
                {
                    loading
                    ? "Logging In..."
                    : "Login"
                }
            </button>

        </div>

    );
}

export default Login;