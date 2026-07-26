# System Architecture - Twitter Sentiment Analysis

```
                       +-------------------------------+
                       |  React Frontend (Vite UI)     |
                       |  Port 3000 / Glassmorphism   |
                       +---------------+---------------+
                                       |
                                       | HTTP REST API Requests (Axios)
                                       v
                       +---------------+---------------+
                       |   FastAPI Backend Server      |
                       |   Port 8000 / Uvicorn Server  |
                       +-------+---------------+-------+
                               |               |
              +----------------+               +---------------+
              |                                                |
              v                                                v
   +----------+----------+                          +----------+----------+
   |  SQLite Database    |                          |  ML Inference Pipeline  |
   |  database/          |                          |  ml_pipeline/models/    |
   |  sentiment.db       |                          |  sentiment_model.pkl    |
   +---------------------+                          +-------------------------+
```
