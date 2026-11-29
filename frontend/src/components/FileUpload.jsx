
import { API_URL } from "../config";
import { useState } from "react";

function FileUpload({ onUpload }) {
    const [file, setFile] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function uploadFile() {
        if (!file) {
            setMessage("Please select a file.");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        setLoading(true);
        setMessage("Uploading...");

        try {
            const response = await fetch(
                "http://localhost:8000/upload",
                {
                    method: "POST",
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail);
            }

            onUpload(data.text);
            setMessage("Successfully uploaded " + data.filename);

        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <section>
            <h2>1. Upload Study Materials</h2>

            <input
                type="file"
                accept=".pdf,.txt"
                onChange={(event) =>
                    setFile(event.target.files[0])
                }
            />

            <button
                onClick={uploadFile}
                disabled={loading}
            >
                {loading ? "Uploading..." : "Upload"}
            </button>

            <p>{message}</p>
        </section>
    );
}

export default FileUpload;
