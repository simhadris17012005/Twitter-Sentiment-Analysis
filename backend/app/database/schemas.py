from pydantic import BaseModel, EmailStr
from typing import List, Optional, Dict
from datetime import datetime

# Auth Schemas
class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    username: str
    password: str

class UserResponse(BaseModel):
    id: int
    username: str
    email: EmailStr
    created_at: datetime

    class Config:
        orm_mode = True

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

# Sentiment Request & Response Schemas
class SinglePredictionRequest(BaseModel):
    text: str

class BatchPredictionRequest(BaseModel):
    texts: List[str]

class PredictionResponse(BaseModel):
    id: Optional[int] = None
    text: str
    cleaned_text: Optional[str] = None
    sentiment: str
    confidence: float
    probabilities: Optional[Dict[str, float]] = None
    source: Optional[str] = "single"
    created_at: Optional[datetime] = None

    class Config:
        orm_mode = True

class AnalyticsSummaryResponse(BaseModel):
    total_predictions: int
    positive_count: int
    negative_count: int
    neutral_count: int
    positive_percentage: float
    negative_percentage: float
    neutral_percentage: float
    average_confidence: float
