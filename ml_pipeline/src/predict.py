import os
import joblib
from preprocessing import clean_tweet

def load_models():
    BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    MODELS_DIR = os.path.join(BASE_DIR, "models")
    
    model = joblib.load(os.path.join(MODELS_DIR, "sentiment_model.pkl"))
    vectorizer = joblib.load(os.path.join(MODELS_DIR, "vectorizer.pkl"))
    label_encoder = joblib.load(os.path.join(MODELS_DIR, "label_encoder.pkl"))
    
    return model, vectorizer, label_encoder

def predict_sentiment(text: str):
    model, vectorizer, label_encoder = load_models()
    cleaned = clean_tweet(text)
    vec = vectorizer.transform([cleaned])
    
    pred_idx = model.predict(vec)[0]
    probabilities = model.predict_proba(vec)[0]
    
    label = label_encoder.inverse_transform([pred_idx])[0]
    confidence = float(max(probabilities))
    
    class_probs = {
        cls: float(prob) 
        for cls, prob in zip(label_encoder.classes_, probabilities)
    }
    
    return {
        "text": text,
        "cleaned_text": cleaned,
        "sentiment": label,
        "confidence": round(confidence, 4),
        "probabilities": class_probs
    }

if __name__ == "__main__":
    sample_text = "I love this app! High quality and sleek design."
    result = predict_sentiment(sample_text)
    print("Prediction Result:")
    print(result)
