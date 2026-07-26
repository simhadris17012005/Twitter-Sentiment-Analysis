from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List, Optional

from app.database.database import get_db
from app.database.models import PredictionHistory, User
from app.database.schemas import AnalyticsSummaryResponse, PredictionResponse
from app.middleware.auth_middleware import get_current_user

router = APIRouter(prefix="/analytics", tags=["Analytics"])

@router.get("/summary", response_model=AnalyticsSummaryResponse)
def get_analytics_summary(db: Session = Depends(get_db)):
    total = db.query(PredictionHistory).count()
    if total == 0:
        return {
            "total_predictions": 0,
            "positive_count": 0,
            "negative_count": 0,
            "neutral_count": 0,
            "positive_percentage": 0.0,
            "negative_percentage": 0.0,
            "neutral_percentage": 0.0,
            "average_confidence": 0.0
        }
    
    pos = db.query(PredictionHistory).filter(PredictionHistory.sentiment == "positive").count()
    neg = db.query(PredictionHistory).filter(PredictionHistory.sentiment == "negative").count()
    neu = db.query(PredictionHistory).filter(PredictionHistory.sentiment == "neutral").count()
    
    avg_conf = db.query(func.avg(PredictionHistory.confidence)).scalar() or 0.0

    return {
        "total_predictions": total,
        "positive_count": pos,
        "negative_count": neg,
        "neutral_count": neu,
        "positive_percentage": round((pos / total) * 100, 2),
        "negative_percentage": round((neg / total) * 100, 2),
        "neutral_percentage": round((neu / total) * 100, 2),
        "average_confidence": round(float(avg_conf), 4)
    }

@router.get("/history", response_model=List[PredictionResponse])
def get_history(
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    db: Session = Depends(get_db)
):
    items = db.query(PredictionHistory).order_by(PredictionHistory.created_at.desc()).offset(skip).limit(limit).all()
    return items

@router.delete("/history/{history_id}")
def delete_history_item(history_id: int, db: Session = Depends(get_db)):
    item = db.query(PredictionHistory).filter(PredictionHistory.id == history_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="History item not found")
    db.delete(item)
    db.commit()
    return {"message": "History item deleted successfully"}
