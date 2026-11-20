
import { useState, useEffect } from "react";

function Stopwatch() {
    const [seconds, setSeconds] = useState(0);
    const [running, setRunning] = useState(false);

    useEffect(() => {
        if (!running) {
            return;
        }

        const interval = setInterval(() => {
            setSeconds(previous => previous + 1);
        }, 1000);

        return () => clearInterval(interval);

    }, [running]);

    function reset() {
        setRunning(false);
        setSeconds(0);
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    const displayTime =
        String(minutes).padStart(2, "0") + ":" +
        String(remainingSeconds).padStart(2, "0");

    return (
        <div className="stopwatch">
            <h2>{displayTime}</h2>

            <button onClick={() => setRunning(true)}>
                Start
            </button>

            <button onClick={() => setRunning(false)}>
                Pause
            </button>

            <button onClick={reset}>
                Reset
            </button>
        </div>
    );
}

export default Stopwatch;
