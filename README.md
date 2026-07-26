# 🐦 Twitter Sentiment Analysis

![Python](https://img.shields.io/badge/Python-3.10-blue)
![FastAPI](https://img.shields.io/badge/Backend-FastAPI-green)
![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61DAFB)
![Machine Learning](https://img.shields.io/badge/Technology-Machine%20Learning-orange)
![Scikit-learn](https://img.shields.io/badge/ML-TF--IDF%20%2B%20Logistic%20Regression-red)
![SQLite](https://img.shields.io/badge/Database-SQLite-blueviolet)
![Docker](https://img.shields.io/badge/Deployment-Docker-2496ED)
![License](https://img.shields.io/badge/License-MIT-yellow)

A **production-inspired Twitter Sentiment Analysis System** built using **Machine Learning**, **FastAPI**, **React (Vite)**, and **SQLite**.

The application predicts whether a tweet expresses **Positive**, **Negative**, or **Neutral** sentiment through a complete Machine Learning pipeline integrated into a modern full-stack web application.

---

# 📌 Project Overview

Social media platforms generate millions of opinions every day. Automatically understanding these opinions helps businesses monitor customer satisfaction, analyze product feedback, track public opinion, and identify trends.

This project demonstrates an end-to-end sentiment analysis workflow including:

* Data preprocessing
* Feature engineering
* Machine Learning model training
* REST API development
* Database integration
* Interactive frontend
* Analytics dashboard
* Docker deployment

The project follows a production-oriented architecture where Machine Learning and Full Stack Development work together.

---

# 🎯 Project Objectives

* Build an end-to-end Machine Learning application
* Perform tweet preprocessing and cleaning
* Train a sentiment classification model
* Develop REST APIs using FastAPI
* Store prediction history using SQLite
* Create an interactive React frontend
* Visualize prediction analytics
* Organize a scalable project structure
* Demonstrate deployment-ready architecture

---

# ✨ Features

✅ Tweet Sentiment Prediction

✅ Positive / Negative / Neutral Classification

✅ TF-IDF Feature Extraction

✅ Logistic Regression Model

✅ Text Cleaning & Preprocessing

✅ Prediction Confidence Score

✅ SQLite Database Storage

✅ REST API using FastAPI

✅ Interactive React Dashboard

✅ Analytics Charts

✅ Prediction History

✅ Modular Backend Architecture

✅ Docker Support

---

# 🛠 Technology Stack

## Programming Language

* Python 3.10

## Frontend

* React
* Vite
* Axios
* CSS3

## Backend

* FastAPI
* Uvicorn
* SQLAlchemy
* Pydantic

## Machine Learning

* Scikit-learn
* TF-IDF Vectorizer
* Logistic Regression
* Label Encoder

## Database

* SQLite

## Libraries

* Pandas
* NumPy
* Joblib
* Scikit-learn

## Development Tools

* VS Code
* Git
* GitHub
* Jupyter Notebook
* Docker

---

# 🧠 Machine Learning Concepts

This project implements:

* Text Preprocessing
* Data Cleaning
* Stopword Removal
* Tokenization
* Feature Engineering
* TF-IDF Vectorization
* Logistic Regression
* Probability Prediction
* Label Encoding
* Model Serialization
* Model Inference

---

# 📂 Project Structure

```text
Twitter-Sentiment-Analysis/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── middleware/
│   │   ├── database/
│   │   ├── config.py
│   │   └── main.py
│   ├── requirements.txt
│   └── Dockerfile
│
├── ml_pipeline/
│   ├── data/
│   ├── models/
│   ├── notebooks/
│   └── src/
│
├── database/
│   └── sentiment.db
│
├── docker/
│
├── tests/
│
├── docs/
│
├── README.md
└── LICENSE
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/simhadris17012005/Twitter-Sentiment-Analysis.git
```

---

## Navigate to Project

```bash
cd Twitter-Sentiment-Analysis
```

---

## Create Virtual Environment

```bash
python -m venv venv
```

---

## Activate Virtual Environment

### Windows

```bash
venv\Scripts\activate
```

### Linux/macOS

```bash
source venv/bin/activate
```

---

# 📦 Install Backend Dependencies

```bash
cd backend

pip install -r requirements.txt
```

---

# 🎯 Train Machine Learning Model

```bash
cd ..

python ml_pipeline/src/train.py
```

This generates:

* sentiment_model.pkl
* vectorizer.pkl
* label_encoder.pkl

inside

```text
ml_pipeline/models/
```

---

# ▶ Run Backend

```bash
cd backend

uvicorn app.main:app --reload --port 8000
```

API Documentation

```text
http://localhost:8000/docs
```

---

# ▶ Run Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend URL

```text
http://localhost:5173
```

---

# 🔄 System Workflow

```text
User

   │

   ▼

React Frontend

   │

HTTP Request

   │

   ▼

FastAPI Backend

   │

Prediction Route

   │

Sentiment Service

   │

Text Cleaning

   │

TF-IDF Vectorizer

   │

Logistic Regression

   │

Prediction

   │

SQLite Database

   │

Response

   │

   ▼

React Dashboard
```

---

# 📊 API Endpoints

| Method | Endpoint   | Description             |
| ------ | ---------- | ----------------------- |
| POST   | /predict   | Predict tweet sentiment |
| POST   | /login     | User Login              |
| POST   | /register  | Register User           |
| GET    | /analytics | Sentiment statistics    |

---

# 🧪 Example Request

```json
{
    "text":"I absolutely love ChatGPT!"
}
```

---

# Example Response

```json
{
  "sentiment":"Positive",
  "confidence":0.96,
  "probabilities":{
      "Positive":0.96,
      "Neutral":0.03,
      "Negative":0.01
  }
}
```

---

# 📸 Screenshots

```
assets/

├── home.png

├── dashboard.png

├── analytics.png

└── prediction.png
```

---

# 🔐 Error Handling

The application handles:

* Missing ML models
* Invalid requests
* Empty tweets
* Database failures
* API validation
* Model loading errors
* Internal server exceptions

---

# 🧪 Testing

Run

```bash
pytest
```

Tests include:

* Backend APIs
* ML Pipeline
* Database
* Prediction Service
* Frontend Components

---

# 🐳 Docker

```bash
cd docker

docker-compose up --build
```

Starts

* Frontend
* Backend
* SQLite
* Nginx

---

# ☁ Deployment

The project can be deployed on:

* Render
* Railway
* Docker
* Azure
* AWS
* Google Cloud

---

# 🚀 Future Improvements

* Deep Learning (LSTM)
* BERT Sentiment Analysis
* Real-time Twitter API
* User Authentication
* Admin Dashboard
* Dark Mode
* Model Retraining Pipeline
* CI/CD using GitHub Actions
* Kubernetes Deployment

---

# 📚 Learning Outcomes

This project demonstrates practical experience in:

* Machine Learning
* Natural Language Processing
* Feature Engineering
* REST API Development
* React Frontend
* FastAPI Backend
* SQLAlchemy ORM
* SQLite Database
* Docker
* Full Stack Integration
* Model Deployment

---

# 🌐 Project Links

## GitHub

https://github.com/simhadris17012005/Twitter-Sentiment-Analysis

## FastAPI

https://fastapi.tiangolo.com/

## React

https://react.dev/

## Scikit-learn

https://scikit-learn.org/

---

# 🏷 GitHub Topics

```text
twitter-sentiment-analysis
machine-learning
nlp
fastapi
react
vite
python
sqlite
scikit-learn
tfidf
logistic-regression
sentiment-analysis
docker
full-stack
portfolio-project
```

---

# 👨‍💻 Author

**Simhadri Bhukya**

B.Tech – Computer Science Engineering

Machine Learning • AI • Full Stack Development

---

# 📄 License

This project is licensed under the MIT License.

---

# ⭐ Acknowledgements

Special thanks to the open-source community and the developers of:

* FastAPI
* React
* Scikit-learn
* Pandas
* NumPy
* SQLAlchemy
* Docker

---

⭐ If you found this project useful, consider giving it a star on GitHub!

