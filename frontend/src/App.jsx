
import { useState } from "react";
import "./App.css";

function App() {
    const [started, setStarted] = useState(false);

    return (
        <main className="container">
            <h1>Active Recall</h1>

            <section className="card">
                <h2>Welcome to Active Recall</h2>

                <p>
                    Upload your study materials,
                    test your memory, and receive
                    AI-powered feedback.
                </p>

                <button onClick={() => setStarted(true)}>
                    Get Started
                </button>

                {started && (
                    <p>Your study session is ready!</p>
                )}
            </section>
        </main>
    );
}

export default App;
