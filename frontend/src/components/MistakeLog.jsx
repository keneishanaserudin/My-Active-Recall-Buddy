
import { useState } from "react";
import { API_URL } from "../config";

function MistakeLog({
    mistakes,
    setMistakes,
    logError,
    setLogError,
    loading
}) {
    const [clearing, setClearing] = useState(false);

    async function clearMistakes() {
        const confirmed = window.confirm(
            "Are you sure you want to delete all mistakes? This cannot be undone."
        );

        if (!confirmed) {
            return;
        }

        setClearing(true);

        try {
            const response = await fetch(
                `${API_URL}/mistakes`,
                {
                    method: "DELETE"
                }
            );

            if (!response.ok) {
                throw new Error("Could not clear mistake log.");
            }

            setMistakes([]);
            setLogError("");

        } catch (error) {
            setLogError(error.message);
        } finally {
            setClearing(false);
        }
    }

    return (
        <section>
            <div className="mistake-header">
                <h2>5. My Mistake Log</h2>

                <button
                    className="danger-button"
                    onClick={clearMistakes}
                    disabled={
                        mistakes.length === 0 ||
                        clearing ||
                        loading
                    }
                >
                    {clearing
                        ? "Clearing..."
                        : "Clear Mistake Log"}
                </button>
            </div>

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
    );
}

export default MistakeLog;
