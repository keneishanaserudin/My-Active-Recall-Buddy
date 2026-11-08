
import { useState } from "react";

function FileUpload() {
    const [file, setFile] = useState(null);

    function handleFileChange(event) {
        setFile(event.target.files[0]);
    }

    return (
        <section>
            <h2>1. Upload Study Materials</h2>

            <input
                type="file"
                accept=".pdf,.txt"
                onChange={handleFileChange}
            />

            {file && (
                <p>Selected file: {file.name}</p>
            )}
        </section>
    );
}

export default FileUpload;
