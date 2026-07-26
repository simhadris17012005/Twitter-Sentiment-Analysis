# API Documentation - Twitter Sentiment Analysis

Base URL: `http://localhost:8000`

## Endpoints

### 1. Health Check
* **GET** `/`
* **Response**: `200 OK`
```json
{
  "status": "online",
  "project": "Twitter Sentiment Analysis API",
  "version": "1.0.0"
}
```

### 2. Predict Single Sentiment
* **POST** `/predict/single`
* **Body**:
```json
{
  "text": "I love this product! Incredible support."
}
```
* **Response**: `200 OK`
```json
{
  "id": 1,
  "text": "I love this product! Incredible support.",
  "cleaned_text": "i love this product incredible support",
  "sentiment": "positive",
  "confidence": 0.9421,
  "probabilities": {
    "positive": 0.9421,
    "negative": 0.0211,
    "neutral": 0.0368
  },
  "source": "single"
}
```

### 3. Predict Batch Sentiments
* **POST** `/predict/batch`
* **Body**:
```json
{
  "texts": [
    "Great product!",
    "Terrible customer service delay."
  ]
}
```

### 4. Twitter Live Search & Predict
* **GET** `/predict/twitter-search?query=AI&limit=5`

### 5. Analytics Summary
* **GET** `/analytics/summary`
```json
{
  "total_predictions": 42,
  "positive_count": 20,
  "negative_count": 12,
  "neutral_count": 10,
  "positive_percentage": 47.62,
  "negative_percentage": 28.57,
  "neutral_percentage": 23.81,
  "average_confidence": 0.8912
}
```

### 6. Authentication
* **POST** `/auth/register` (register new user)
* **POST** `/auth/login` (obtain JWT bearer token)
