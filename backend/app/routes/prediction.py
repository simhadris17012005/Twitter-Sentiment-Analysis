from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional

from app.database.database import get_db
from app.database.models import PredictionHistory, User
from app.database.schemas import (
    SinglePredictionRequest, 
    BatchPredictionRequest, 
    PredictionResponse
)
from app.services.sentiment_service import sentiment_service
from app.services.twitter_service import twitter_service
from app.middleware.auth_middleware import get_current_user

router = APIRouter(prefix="/predict", tags=["Prediction"])

@router.post("/single", response_model=PredictionResponse)
def predict_single(
    payload: SinglePredictionRequest, 
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_current_user)
):
    if not payload.text.strip():
        raise HTTPException(status_code=400, detail="Text cannot be empty")
    
    result = sentiment_service.predict(payload.text)
    
    # Save to history DB
    history_item = PredictionHistory(
        text=result["text"],
        cleaned_text=result["cleaned_text"],
        sentiment=result["sentiment"],
        confidence=result["confidence"],
        source="single",
        user_id=current_user.id if current_user else None
    )
    db.add(history_item)
    db.commit()
    db.refresh(history_item)

    result["id"] = history_item.id
    result["created_at"] = history_item.created_at
    result["source"] = "single"
    return result

@router.post("/batch", response_model=List[PredictionResponse])
def predict_batch(
    payload: BatchPredictionRequest,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_current_user)
):
    if not payload.texts:
        raise HTTPException(status_code=400, detail="Texts list cannot be empty")
    
    results = []
    for text in payload.texts:
        if not text.strip():
            continue
        res = sentiment_service.predict(text)
        history_item = PredictionHistory(
            text=res["text"],
            cleaned_text=res["cleaned_text"],
            sentiment=res["sentiment"],
            confidence=res["confidence"],
            source="batch",
            user_id=current_user.id if current_user else None
        )
        db.add(history_item)
        db.commit()
        db.refresh(history_item)

        res["id"] = history_item.id
        res["created_at"] = history_item.created_at
        res["source"] = "batch"
        results.append(res)
        
    return results

@router.get("/twitter-search", response_model=List[PredictionResponse])
def search_twitter_and_predict(
    query: str = Query(..., description="Hashtag or keyword to search"),
    limit: int = Query(5, ge=1, le=10),
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_current_user)
):
    tweets = twitter_service.fetch_tweets_by_keyword(query=query, limit=limit)
    results = []
    for text in tweets:
        res = sentiment_service.predict(text)
        history_item = PredictionHistory(
            text=res["text"],
            cleaned_text=res["cleaned_text"],
            sentiment=res["sentiment"],
            confidence=res["confidence"],
            source=f"twitter:{query}",
            user_id=current_user.id if current_user else None
        )
        db.add(history_item)
        db.commit()
        db.refresh(history_item)

        res["id"] = history_item.id
        res["created_at"] = history_item.created_at
        res["source"] = f"twitter:{query}"
        results.append(res)

    return results
