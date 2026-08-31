import { useEffect, useState } from "react";

import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

import api from "../services/api";

function Notifications() {

    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchNotifications();
    }, []);

    const fetchNotifications = async () => {

        try {

            setLoading(true);
            setError("");

            const res = await api.get("/notifications");

            setNotifications(res.data.notifications || []);

        }

        catch (err) {
            setError(
                err.response?.data?.message || "Failed to load notifications"
            );
        } finally {
            setLoading(false);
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

        <div className="container">

            <h1>Notifications</h1>

            {notifications.length === 0 && (
                <p className="empty-state">You have no notifications.</p>
            )}

            {
                notifications.map(
                    notification => (
                        <div
                            className={`list-item ${notification.isRead ? "" : "unread"}`}
                            key={notification._id}
                        >
                            <p>{notification.message}</p>
                        </div>
                    )
                )
            }

        </div>

    );

}

export default Notifications;
