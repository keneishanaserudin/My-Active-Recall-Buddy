
import { useState, useEffect } from "react";
import "./App.css";
import FileUpload from "./components/FileUpload";
import Stopwatch from "./components/Stopwatch";
import VoiceRecall from "./components/VoiceRecall";
import { API_URL } from "./config";

function App() {
    const [status, setStatus] = useState("");
    const [notes, setNotes] = useState("");
    const [topic, setTopic] = useState("");
    const [answer, setAnswer] = useState("");

    const [feedback, setFeedback] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [mistakes, setMistakes] = useState([]);
    const [logError, setLogError] = useState("");

    async function checkBackend() {
        try {
            const response = await fetch(
                `${API_URL}/health`
            );

            const data = await response.json();
            setStatus(data.message);
        } catch (error) {
            setStatus("Backend is not connected.");
        }
    }

    async function submitRecall() {
        setError("");
        setFeedback(null);

        if (!notes || !topic.trim() || !answer.trim()) {
            setError(
                "Please upload notes, enter a topic, and write an answer."
            );
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(
                `${API_URL}/feedback`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        notes: notes,
                        topic: topic,
                        answer: answer
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail);
            }

            setFeedback(data);
            await loadMistakes();

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }


    async function loadMistakes() {
        try {
            const response = await fetch(
                `${API_URL}/mistakes`
            );

            if (!response.ok) {
                throw new Error("Could not load mistakes.");
            }

            const data = await response.json();
            setMistakes(data);
            setLogError("");

        } catch (error) {
            setLogError(error.message);
        }
    }

    useEffect(() => {
        loadMistakes();
    }, []);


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

                <Stopwatch />

                <VoiceRecall
                    onTranscript={(text) =>
                        setAnswer((previous) =>
                            previous ? previous + " " + text : text
                        )
                    }
                />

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

                <button
                    onClick={submitRecall}
                    disabled={loading}
                >
                    {loading ? "Analyzing..." : "Submit for AI Feedback"}
                </button>

                {error && <p className="error">{error}</p>}

                {feedback && (
                    <section>
                        <h2>4. AI Feedback</h2>

                        <h3 className="correct">
                            Correct Concepts
                        </h3>

                        <ul>
                            {feedback.correct.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>

                        <h3 className="incorrect">
                            Incorrect Concepts
                        </h3>

                        <ul>
                            {feedback.incorrect.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>

                        <h3 className="missing">
                            Missing Concepts
                        </h3>

                        <ul>
                            {feedback.missing.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>

                        <h3>Summary</h3>
                        <p>{feedback.summary}</p>
                    </section>
                )}

            </section>
            <section>
                <h2>5. My Mistake Log</h2>

                <p>
                    Review your previous mistakes before
                    your next study session.
                </p>

                {logError && (
                    <p className="error">{logError}</p>
                )}

                {mistakes.length === 0 && !logError && (
                    <p>No mistakes recorded yet.</p>
                )}

                {mistakes.map((mistake) => (
                    <div
                        className="mistake"
                        key={mistake.id}
                    >
                        <h3>{mistake.topic}</h3>

                        <strong>{mistake.type}</strong>

                        <p>{mistake.description}</p>

                        <small>{mistake.created_at} UTC</small>
                    </div>
                ))}
            </section>
            </main>
    );
}

export default App;
