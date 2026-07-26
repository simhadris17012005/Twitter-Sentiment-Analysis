import os

class Settings:
    PROJECT_NAME: str = "Twitter Sentiment Analysis API"
    PROJECT_VERSION: str = "1.0.0"
    
    BASE_DIR: str = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    DB_PATH: str = os.path.join(BASE_DIR, "database", "sentiment.db")
    DATABASE_URL: str = os.getenv("DATABASE_URL", f"sqlite:///{DB_PATH}")
    
    SECRET_KEY: str = os.getenv("SECRET_KEY", "super-secret-jwt-key-for-twitter-sentiment-analysis")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24  # 24 hours

    ML_MODELS_DIR: str = os.path.join(BASE_DIR, "ml_pipeline", "models")
    
settings = Settings()
