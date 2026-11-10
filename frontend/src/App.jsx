
import { useState } from "react";
import "./App.css";
import FileUpload from "./components/FileUpload";

function App() {
    const [status, setStatus] = useState("");

    async function checkBackend() {
        try {
            const response = await fetch(
                "http://localhost:8000/health"
            );

            const data = await response.json();
            setStatus(data.message);
        } catch (error) {
            setStatus("Backend is not connected.");
        }
    }

    return (
        <main className="container">
            <h1>My Active Recall Buddy</h1>
            <p>Learn actively. Remember better.</p>

            <section>
                <h2>Welcome!</h2>

                <p>
                    Upload your study materials,
                    practice active recall, and
                    receive AI feedback.
                </p>

                <button onClick={checkBackend}>
                    Check Backend
                </button>

                <p>{status}</p>
            </section>
            <FileUpload />
        </main>
    );
}

export default App;
