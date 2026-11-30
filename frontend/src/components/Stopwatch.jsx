
import { useState, useEffect } from "react";

function Stopwatch() {
    const [seconds, setSeconds] = useState(0);
    const [running, setRunning] = useState(false);
    const [started, setStarted] = useState(false);

    useEffect(() => {
        if (!running) {
            return;
        }

        const interval = setInterval(() => {
            setSeconds((previous) => previous + 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [running]);

    function start() {
        setStarted(true);
        setRunning(true);
    }

    function pause() {
        setRunning(false);
    }

    function resume() {
        setRunning(true);
    }

    function reset() {
        setRunning(false);
        setStarted(false);
        setSeconds(0);
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    const formattedTime =
        String(minutes).padStart(2, "0") +
        ":" +
        String(remainingSeconds).padStart(2, "0");

    return (
        <div className="stopwatch">
            <h2>{formattedTime}</h2>

            <div className="stopwatch-controls">
                <button
                    onClick={start}
                    disabled={started}
                >
                    Start
                </button>

                <button onClick={reset}>
                    Reset
                </button>

                <button
                    onClick={pause}
                    disabled={!running}
                    title="Pause"
                    aria-label="Pause"
                >
                    ▮▮
                </button>

                <button
                    onClick={resume}
                    disabled={!started || running}
                    title="Resume"
                    aria-label="Resume"
                >
                    ▶︎
                </button>
            </div>
        </div>
    );
}

export default Stopwatch;
