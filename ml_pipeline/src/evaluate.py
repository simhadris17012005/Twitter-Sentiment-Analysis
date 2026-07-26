import os
import pandas as pd
import joblib
from sklearn.metrics import classification_report, confusion_matrix, accuracy_score

def evaluate_model():
    BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    TEST_CSV = os.path.join(BASE_DIR, "data", "processed", "test.csv")
    MODELS_DIR = os.path.join(BASE_DIR, "models")
    
    if not os.path.exists(TEST_CSV):
        print(f"Test data not found at {TEST_CSV}. Run train.py first.")
        return

    test_df = pd.read_csv(TEST_CSV)
    model = joblib.load(os.path.join(MODELS_DIR, "sentiment_model.pkl"))
    vectorizer = joblib.load(os.path.join(MODELS_DIR, "vectorizer.pkl"))
    label_encoder = joblib.load(os.path.join(MODELS_DIR, "label_encoder.pkl"))

    X_test_vec = vectorizer.transform(test_df["text"])
    y_true = label_encoder.transform(test_df["sentiment"])
    y_pred = model.predict(X_test_vec)

    print("=== MODEL EVALUATION METRICS ===")
    print(f"Accuracy: {accuracy_score(y_true, y_pred) * 100:.2f}%\n")
    print("Classification Report:")
    print(classification_report(y_true, y_pred, target_names=label_encoder.classes_))
    print("Confusion Matrix:")
    print(confusion_matrix(y_true, y_pred))

if __name__ == "__main__":
    evaluate_model()
