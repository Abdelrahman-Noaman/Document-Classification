<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f0c29,50:302b63,100:24243e&height=200&section=header&text=Document%20Classification%20Dashboard&fontSize=36&fontColor=ffffff&fontAlignY=35&desc=AI-Powered%20Text%20Classification%20using%20Fine-Tuned%20Transformers&descAlignY=58&descColor=a78bfa&animation=fadeIn" width="100%"/>

<a href="https://git.io/typing-svg">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=20&pause=1000&color=A78BFA&center=true&vCenter=true&width=600&lines=Classify+news+in+real+time+%F0%9F%93%B0;Fine-tuned+Transformer+on+AG+News+%F0%9F%A4%96;Built+with+FastAPI+%2B+Python+%E2%9A%A1;Confidence+scoring+on+every+prediction+%F0%9F%93%8A" alt="Typing SVG" />
</a>

<br/>

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![HuggingFace](https://img.shields.io/badge/HuggingFace-FFD21E?style=for-the-badge&logo=huggingface&logoColor=black)
![PyTorch](https://img.shields.io/badge/PyTorch-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

</div>

---

## 🧠 What is this?

A lightweight yet powerful AI dashboard that classifies any news article into one of four categories in real time — using a fine-tuned Transformer model trained on the AG News dataset.

> *"I got tired of reading the news. So I built an AI to categorize it for me."*

---

## 📰 Categories

| Label | Category |
|-------|----------|
| 📰 | World |
| ⚽ | Sports |
| 💼 | Business |
| 🔬 | Sci/Tech |

---

## ✨ Features

- 🧠 **Real-time text classification** — instant predictions on any input
- 📊 **Confidence scoring** — know exactly how sure the model is
- 📦 **Batch classification** — classify multiple texts at once via `/classify/batch`
- ⚡ **FastAPI backend** — fast, clean, and production-ready
- 🎨 **Responsive dashboard UI** — polished editorial design, works on any screen
- 📄 **Auto-generated API docs** — available at `/docs` via Swagger UI

---

## 🏗️ Project Structure

```
Document-Classification/
│
├── app.py                  # FastAPI backend & model loading
├── requirements.txt        # Python dependencies
├── static/
│   ├── index.html          # Frontend dashboard
│   ├── styles.css          # UI styling
│   └── app.js              # Frontend logic
└── ag_news_finetuned_model/ # Fine-tuned Transformer model
```

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/Abdelrahman-Noaman/Document-Classification.git
cd Document-Classification
```

### 2. Install dependencies
```bash
pip install -r requirements.txt
```

### 3. Start the app
```bash
python app.py
```

### 4. Open your browser
```
http://localhost:8000
```

### 5. Explore the API docs
```
http://localhost:8000/docs
```

---

## 🔌 API Endpoints

### Single Classification
```http
POST /classify
Content-Type: application/json

{
  "text": "NASA launches new satellite into orbit"
}
```

**Response:**
```json
{
  "label": "Sci/Tech",
  "confidence": 0.97
}
```

### Batch Classification
```http
POST /classify/batch
Content-Type: application/json

{
  "texts": [
    "Stock markets hit record highs",
    "Brazil wins the World Cup"
  ]
}
```

---

## 🤖 Model Details

| Property | Value |
|----------|-------|
| Base Model | DistilBERT / BERT (fine-tuned) |
| Dataset | AG News |
| Classes | 4 (World, Sports, Business, Sci/Tech) |
| Framework | Hugging Face Transformers + PyTorch |
| Serving | FastAPI |

---

## 💡 What I Learned

Fine-tuning a Transformer model forces you to think differently. You stop seeing text as words and start seeing it as patterns, weights, and probabilities. When the model gets it wrong, you do not just fix a bug — you rethink the whole approach.

This project gave me deep hands-on experience in:
- NLP and Transformer fine-tuning
- REST API design with FastAPI
- AI model deployment and serving
- Building production-grade AI dashboards

---

## 👨‍💻 Author

<div align="center">

**Abdelrahman Noaman Mohammed**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/abdelrahman-noaman-74b188175)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Abdelrahman-Noaman)
[![Gmail](https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:abdelrahmannuaman6@gmail.com)

</div>

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:24243e,50:302b63,100:0f0c29&height=120&section=footer" width="100%"/>

*"The best way to understand AI is to build with it."*

</div>
