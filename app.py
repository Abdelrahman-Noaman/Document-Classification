from fastapi import FastAPI, HTTPException
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field
from transformers import pipeline
from typing import List, Dict
from pathlib import Path
import uvicorn

# ── App setup ────────────────────────────────────────────────────────────────
app = FastAPI(
    title="Document Classifier API",
    description="Classifies text into: World, Sports, Business, Sci/Tech",
    version="1.0.0"
)

static_dir = Path(__file__).resolve().parent / "static"
if static_dir.exists():
    app.mount("/static", StaticFiles(directory=str(static_dir)), name="static")

# ── Load model on startup (once) ─────────────────────────────────────────────
MODEL_PATH = "./ag_news_finetuned_model"  # Path to your saved model
classifier = pipeline(
    "text-classification",
    model=MODEL_PATH,
    return_all_scores=True
)

# ── Request / Response schemas ────────────────────────────────────────────────
class ClassifyRequest(BaseModel):
    text: str = Field(..., min_length=10, max_length=5000,
                      example="Apple releases new AI chip for iPhone")

class ScoreItem(BaseModel):
    label: str
    score: float

class ClassifyResponse(BaseModel):
    predicted_label: str
    confidence: float
    all_scores: List[ScoreItem] = []

# ── Endpoints ─────────────────────────────────────────────────────────────────
@app.get("/", response_class=HTMLResponse)
def root():
    index_path = static_dir / "index.html"
    if index_path.exists():
        return index_path.read_text(encoding="utf-8")
    return {"message": "Document Classifier API is running. Visit /docs for usage."}

@app.get("/health")
def health():
    return {"status": "healthy", "model": MODEL_PATH}

@app.post("/classify", response_model=ClassifyResponse)
def classify_document(request: ClassifyRequest):
    results = classifier(request.text, top_k=None)
    
    # Flatten if nested list
    if isinstance(results[0], list):
        results = results[0]
    
    best = max(results, key=lambda x: x["score"])

    return ClassifyResponse(
        predicted_label=best["label"],
        confidence=round(best["score"], 4),
        all_scores=[
            ScoreItem(label=r["label"], score=round(r["score"], 4))
            for r in sorted(results, key=lambda x: -x["score"])
        ]
    )

@app.post("/classify/batch", response_model=List[ClassifyResponse])
def classify_batch(texts: List[str]):
    if len(texts) > 32:
        raise HTTPException(status_code=400, detail="Maximum batch size is 32")

    batch_results = classifier(texts, top_k=None, batch_size=8)
    responses = []

    for results in batch_results:
        # Flatten if nested list
        if isinstance(results[0], list):
            results = results[0]
            
        best = max(results, key=lambda x: x["score"])
        responses.append(ClassifyResponse(
            predicted_label=best["label"],
            confidence=round(best["score"], 4),
            all_scores=[
                ScoreItem(label=r["label"], score=round(r["score"], 4))
                for r in sorted(results, key=lambda x: -x["score"])
            ]
        ))

    return responses

# ── Run server ────────────────────────────────────────────────────────────────
if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)

