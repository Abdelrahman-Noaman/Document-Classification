# Document Classification Dashboard

A lightweight FastAPI dashboard for classifying text using a fine-tuned AG News model.

## Project overview

This project provides:

- `app.py`: a FastAPI backend that loads a fine-tuned `ag_news_finetuned_model` and exposes a `/classify` endpoint.
- `static/`: the frontend UI assets served by FastAPI for entering text and viewing classification results.
- `requirements.txt`: Python dependencies needed to run the server.

The frontend is designed to feel like a polished editorial dashboard while making text classification fast and intuitive.

## Features

- Single-text classification via `/classify`
- Detailed category confidence scoring
- Modern, editorial UI with a bright, refined aesthetic
- FastAPI static file serving for a seamless local experience

## Running the app

1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
2. Start the app:
   ```bash
   python app.py
   ```
3. Open your browser at:
   ```text
   http://localhost:8000
   ```

## Notes

- The model is stored in `ag_news_finetuned_model/`.
- The frontend uses `static/index.html`, `static/styles.css`, and `static/app.js`.
- The `/` route returns the dashboard page, while `/docs` provides FastAPI API docs.
