import { useState } from "react";
import api from "../services/api";

function ResumeUpload() {

    const [file, setFile] = useState(null);

    const uploadResume = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const formData =
                new FormData();

            formData.append(
                "resume",
                file
            );

            const res =
                await api.post(
                    "/users/upload-resume",
                    formData,
                    {
                        headers: {
                            Authorization: token
                        }
                    }
                );

            alert(
                "Resume Uploaded Successfully"
            );

            console.log(res.data);

        } catch (error) {

            console.log(error);

            alert("Upload Failed");

        }

    };

    return (

        <div>

            <h2>Upload Resume</h2>

            <input
                type="file"
                onChange={(e) =>
                    setFile(
                        e.target.files[0]
                    )
                }
            />

            <br />
            <br />

            <button
                onClick={uploadResume}
            >
                Upload Resume
            </button>

        </div>

    );

}

export default ResumeUpload;