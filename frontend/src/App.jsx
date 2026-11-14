
import { useState } from "react";
import "./App.css";
import FileUpload from "./components/FileUpload";

function App() {
    const [status, setStatus] = useState("");
    const [notes, setNotes] = useState("");
    const [topic, setTopic] = useState("");
    const [answer, setAnswer] = useState("");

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
            <FileUpload onUpload={setNotes} />
                {notes && (<p>Study materials loaded: {notes.length} characters.</p>)}
            <section>
                <h2>2. Select a Topic</h2>
                <input
                    type="text"
                    placeholder="Enter a topic from your notes"
                    value={topic}
                    onChange={(event) =>
                        setTopic(event.target.value)
                    }
                />
                {topic && <p>Studying: {topic}</p>}
            </section>
            <section>
                <h2>3. Recall from Memory</h2>

                <p>
                    Without looking at your notes, write everything
                    you remember about {topic || "your topic"}.
                </p>

                <textarea
                    rows={10}
                    placeholder="Write your explanation here..."
                    value={answer}
                    onChange={(event) =>
                        setAnswer(event.target.value)
                    }
                />

                <p>
                    Word count: {
                        answer.trim()
                            ? answer.trim().split(/\s+/).length
                            : 0
                    }
                </p>
            </section>
            </main>
    );
}

export default App;
