
import { useState, useRef } from "react";

function VoiceRecall({ onTranscript }) {
    const [listening, setListening] = useState(false);
    const [error, setError] = useState("");
    const recognitionRef = useRef(null);

    function startListening() {
        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            setError("Speech recognition is not supported in this browser.");
            return;
        }

        setError("");

        const recognition = new SpeechRecognition();

        recognition.lang = "en-US";
        recognition.continuous = true;
        recognition.interimResults = false;

        recognition.onresult = (event) => {
            for (
                let i = event.resultIndex;
                i < event.results.length;
                i++
            ) {
                if (event.results[i].isFinal) {
                    const transcript =
                        event.results[i][0].transcript;

                    onTranscript(transcript);
                }
            }
        };

        recognition.onstart = () => {
            setListening(true);
        };

        recognition.onend = () => {
            setListening(false);
        };

        recognition.onerror = (event) => {
            setError("Speech recognition error: " + event.error);
            setListening(false);
        };

        recognitionRef.current = recognition;

        try {
            recognition.start();
        } catch (error) {
            setError("Could not start speech recognition.");
        }
    }

    function stopListening() {
        if (recognitionRef.current) {
            recognitionRef.current.stop();
        }
    }

    return (
        <div className="voice-recall">
            <button
                onClick={startListening}
                disabled={listening}
            >
                Start Speaking
            </button>

            <button
                onClick={stopListening}
                disabled={!listening}
            >
                Stop Speaking
            </button>

            {listening && <p>Listening...</p>}

            {error && (
                <p style={{ color: "red" }}>{error}</p>
            )}
        </div>
    );
}

export default VoiceRecall;
