import {
    useEffect,
    useState
}
from "react";

import Loader
from "../components/Loader";

import ErrorMessage
from "../components/ErrorMessage";

import api
from "../services/api";

function Notifications(){

    const [
        notifications,
        setNotifications
    ] = useState([]);

    const [loading,
        setLoading] =
        useState(true);

    const [error,
        setError] =
        useState("");

    useEffect(()=>{

        fetchNotifications();

    },[]);

    const fetchNotifications =
    async()=>{

        try{

            const token =
            localStorage.getItem(
                "token"
            );

            const res =
            await api.get(

                "/notifications",

                {
                    headers:{
                        Authorization:
                        `Bearer ${token}`
                    }
                }

            );

            setNotifications(
                res.data.notifications
            );

        }

        catch(error){

            console.log(error);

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

    return(

        <div>

            <h1>

                Notifications

            </h1>

            {

                notifications.map(

                    notification=>(

                        <div
                            key={
                                notification._id
                            }
                        >

                            <p>

                                {
                                    notification.message
                                }

                            </p>

                        </div>

                    )

                )

            }

        </div>

    );

}

export default Notifications;