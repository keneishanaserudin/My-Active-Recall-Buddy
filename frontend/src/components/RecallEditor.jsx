
import Stopwatch from "./Stopwatch";
import VoiceRecall from "./VoiceRecall";

function RecallEditor({ topic, answer, setAnswer }) {
    return (
        <section>
            <h2>3. Recall from Memory</h2>

            <p>
                Without looking at your notes, write or speak
                everything you remember about {topic || "your topic"}.
            </p>

            <VoiceRecall
                onTranscript={(text) =>
                    setAnswer((previous) =>
                        previous ? previous + " " + text : text
                    )
                }
            />

            <div className="recall-layout">
                <div className="recall-writing">
                    <textarea
                        rows={10}
                        placeholder="Write or speak your explanation here..."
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
                </div>

                <div className="recall-timer">
                    <Stopwatch />
                </div>
            </div>
        </section>
    );
}

export default RecallEditor;
