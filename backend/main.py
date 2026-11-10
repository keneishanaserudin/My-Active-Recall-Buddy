from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import pymupdf

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.get("/")
def home():
    return {"message": "Welcome to My Active Recall Buddy"}

@app.get("/health")
def health():
    return {"message": "Backend is connected!"}


@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    filename = file.filename or ""
    contents = await file.read(5 * 1024 * 1024 + 1)

    if len(contents) > 5 * 1024 * 1024:
        raise HTTPException(
            status_code=400,
            detail="File must be smaller than 5 MB."
        )

    try:
        if filename.lower().endswith(".pdf"):
            text = ""

            with pymupdf.open(
                stream=contents,
                filetype="pdf"
            ) as document:
                for page in document:
                    text += page.get_text() + "\n"

        elif filename.lower().endswith(".txt"):
            text = contents.decode("utf-8")

        else:
            raise HTTPException(
                status_code=400,
                detail="Only PDF and TXT files are supported."
            )

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Could not read the uploaded file."
        )

    if not text.strip():
        raise HTTPException(
            status_code=400,
            detail="No readable text was found."
        )

    return {
        "filename": filename,
        "text": text
    }
