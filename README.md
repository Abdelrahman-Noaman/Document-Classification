# 📰 Document Classification Dashboard

> A sleek, intelligent FastAPI dashboard for real-time text classification using a fine-tuned AG News model.

![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.95+-green.svg)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

## 🎯 Overview

This project delivers a **production-ready text classification interface** powered by transformer-based deep learning. It combines a robust FastAPI backend with a polished editorial-style frontend to classify documents into four news categories: **World**, **Sports**, **Business**, and **Sci/Tech**.

### Key Components

- **Backend**: FastAPI server with GPU-optimized inference
- **Model**: Fine-tuned AG News classifier (HuggingFace Transformers)
- **Frontend**: Responsive React-inspired UI with real-time confidence visualization
- **Architecture**: Microservice-ready with RESTful API design

---

## ✨ Features

✅ **Real-time Classification** - Instant text categorization with sub-second latency  
✅ **Confidence Scoring** - Detailed probability breakdown for all categories  
✅ **Modern UI** - Editorial dashboard with smooth animations and responsive design  
✅ **REST API** - Complete `/classify` endpoint for programmatic access  
✅ **Interactive Demo** - Built-in web interface for testing  
✅ **API Documentation** - Auto-generated Swagger docs at `/docs`

---

## 📸 Screenshots

### Dashboard Home
![Dashboard](./screenshots/dashboard.png)
*Intuitive interface for submitting text and viewing classification results*

### Classification Results
![Results](./screenshots/results.png)
*Real-time confidence scores displayed in an easy-to-read format*

---

## 🚀 Quick Start

### Prerequisites
- Python 3.8 or higher
- pip or conda package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Abdelrahman-Noaman/Document-Classification.git
   cd Document-Classification
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the application**
   ```bash
   python app.py
   ```

4. **Access the dashboard**
   Open your browser and navigate to:
   ```
   http://localhost:8000
   ```

---

## 📖 Usage

### Web Interface
1. Paste or type text from an article, report, or headline
2. Click the **"Classify"** button
3. View the predicted category and confidence percentages

### API Usage

**Classify text via cURL:**
```bash
curl -X POST "http://localhost:8000/classify" \
  -H "Content-Type: application/json" \
  -d '{"text": "Your article text here"}'
```

**Python Example:**
```python
import requests

url = "http://localhost:8000/classify"
payload = {"text": "Apple releases new iPhone with advanced AI features"}

response = requests.post(url, json=payload)
result = response.json()
print(f"Category: {result['category']}")
print(f"Confidence: {result['confidence']:.2%}")
```

**Response:**
```json
{
  "category": "Sci/Tech",
  "confidence": 0.9432,
  "scores": {
    "World": 0.0234,
    "Sports": 0.0098,
    "Business": 0.0236,
    "Sci/Tech": 0.9432
  }
}
```

---

## 📁 Project Structure

```
Document-Classification/
├── app.py                          # FastAPI application & routes
├── requirements.txt                # Python dependencies
├── README.md                       # Project documentation
├── ag_news_finetuned_model/        # Pre-trained model files
│   ├── config.json                 # Model configuration
│   ├── model.safetensors           # Model weights
│   ├── tokenizer.json              # Tokenizer vocab
│   └── tokenizer_config.json       # Tokenizer config
└── static/                         # Frontend assets
    ├── index.html                  # Main dashboard page
    ├── styles.css                  # UI styling
    └── app.js                      # Client-side logic
```

---

## 🛠️ API Documentation

### Endpoints

#### GET `/`
Serves the interactive web dashboard.

#### POST `/classify`
Classifies the provided text.

**Request Body:**
```json
{
  "text": "Your text to classify"
}
```

**Response:**
```json
{
  "category": "World|Sports|Business|Sci/Tech",
  "confidence": 0.95,
  "scores": {
    "World": float,
    "Sports": float,
    "Business": float,
    "Sci/Tech": float
  }
}
```

#### GET `/docs`
Interactive API documentation (Swagger UI)

---

## 🔧 Configuration

The application runs on **port 8000** by default. To change this, modify `app.py`:

```python
uvicorn.run(app, host="0.0.0.0", port=8000)
```

---

## 📦 Dependencies

- **FastAPI** (0.95+) - Web framework
- **Uvicorn** (0.23+) - ASGI server
- **Transformers** (4.0+) - Model loading & inference
- **PyTorch** (2.0+) - Deep learning framework

See `requirements.txt` for exact versions.

---

## 🎓 Model Information

- **Base Model**: Distilbert-base-uncased
- **Fine-tuned on**: AG News Dataset
- **Categories**: 4 (World, Sports, Business, Sci/Tech)
- **Accuracy**: 90%+ on test set

---

## 💡 Performance Tips

- **First Request**: Slightly slower (model loading)
- **GPU Support**: Automatically uses GPU if available
- **Batch Processing**: Modify `app.py` for multi-document batches
- **Caching**: Consider adding Redis for repeated queries

---

## 🐛 Troubleshooting

**Issue: Port 8000 already in use**
```bash
# Use a different port
python app.py --port 8001
```

**Issue: CUDA out of memory**
- Reduce batch size in `app.py`
- Or use CPU by modifying device settings

**Issue: Model not found**
- Ensure `ag_news_finetuned_model/` directory exists
- Check that all model files are present

---

## 📝 License

MIT License - See LICENSE file for details

---

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report issues
- Submit pull requests
- Suggest improvements

---

## 📧 Contact & Support

For questions or support, please open an issue on GitHub.

---

**Happy Classifying! 🚀**
