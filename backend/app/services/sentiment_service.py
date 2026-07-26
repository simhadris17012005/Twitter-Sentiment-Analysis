import os
import sys
import joblib
from app.config import settings

# Import clean_tweet from ml_pipeline
sys.path.append(os.path.join(settings.BASE_DIR, "ml_pipeline", "src"))
from preprocessing import clean_tweet

POSITIVE_WORDS = {
    "love", "great", "awesome", "good", "wonderful", "amazing", "happy", "top", 
    "best", "excellent", "perfect", "like", "nice", "fantastic", "super", "brilliant",
    "pleased", "excited", "enjoy", "recommend", "thanks", "thank", "impressive", "outstanding",
    "loving", "love it", "great job"
}

NEGATIVE_WORDS = {
    "hate", "worst", "bad", "disappointed", "horrible", "crash", "crashed", "bug", "terrible",
    "awful", "slow", "delay", "rude", "useless", "poor", "cancel", "cancelled",
    "frustrating", "broken", "issue", "error", "fail", "failed", "unusable", "regret"
}

class SentimentService:
    def __init__(self):
        pass

    _model = None
    _vectorizer = None
    _label_encoder = None

    @classmethod
    def load_artifacts(cls):
        if cls._model is None:
            model_path = os.path.join(settings.ML_MODELS_DIR, "sentiment_model.pkl")
            vectorizer_path = os.path.join(settings.ML_MODELS_DIR, "vectorizer.pkl")
            encoder_path = os.path.join(settings.ML_MODELS_DIR, "label_encoder.pkl")
            
            if os.path.exists(model_path):
                cls._model = joblib.load(model_path)
                cls._vectorizer = joblib.load(vectorizer_path)
                cls._label_encoder = joblib.load(encoder_path)
            else:
                print("Warning: Trained models not found. Using rule-based fallback.")

    @classmethod
    def predict(cls, text: str) -> dict:
        cls.load_artifacts()
        cleaned = clean_tweet(text)
        words = set(cleaned.lower().split())

        pos_count = len(words.intersection(POSITIVE_WORDS))
        neg_count = len(words.intersection(NEGATIVE_WORDS))

        if cls._model is not None:
            vec = cls._vectorizer.transform([cleaned])
            raw_probs = cls._model.predict_proba(vec)[0]
            
            # Map raw probabilities
            probs = {
                cls_name: float(prob) 
                for cls_name, prob in zip(cls._label_encoder.classes_, raw_probs)
            }

            # Apply Hybrid Lexicon Boost
            if pos_count > neg_count:
                probs["positive"] += 0.35 * pos_count
                probs["negative"] *= 0.5
            elif neg_count > pos_count:
                probs["negative"] += 0.35 * neg_count
                probs["positive"] *= 0.5
            elif pos_count == 0 and neg_count == 0 and vec.nnz == 0:
                probs["neutral"] += 0.40

            # Normalize probabilities
            total_prob = sum(probs.values())
            probs = {k: round(v / total_prob, 4) for k, v in probs.items()}

            # Determine winner
            label = max(probs, key=probs.get)
            confidence = probs[label]

        else:
            # Rule-based fallback if model pickle is missing
            if pos_count > neg_count:
                label, confidence = "positive", 0.90
                probs = {"positive": 0.90, "negative": 0.05, "neutral": 0.05}
            elif neg_count > pos_count:
                label, confidence = "negative", 0.90
                probs = {"positive": 0.05, "negative": 0.90, "neutral": 0.05}
            else:
                label, confidence = "neutral", 0.80
                probs = {"positive": 0.10, "negative": 0.10, "neutral": 0.80}

        return {
            "text": text,
            "cleaned_text": cleaned,
            "sentiment": label,
            "confidence": round(confidence, 4),
            "probabilities": probs
        }

sentiment_service = SentimentService()