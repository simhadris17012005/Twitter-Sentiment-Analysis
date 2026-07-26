import os
import json
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, accuracy_score

from preprocessing import clean_tweet
from feature_engineering import create_vectorizer, encode_labels, save_artifact

def train_sentiment_model():
    BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    RAW_DATA_PATH = os.path.join(BASE_DIR, "data", "raw", "twitter_sentiment_raw.jsonl")
    PROCESSED_DIR = os.path.join(BASE_DIR, "data", "processed")
    MODELS_DIR = os.path.join(BASE_DIR, "models")

    os.makedirs(PROCESSED_DIR, exist_ok=True)
    os.makedirs(MODELS_DIR, exist_ok=True)

    print("Step 1: Loading raw data...")
    records = []
    with open(RAW_DATA_PATH, "r", encoding="utf-8") as f:
        for line in f:
            if line.strip():
                records.append(json.loads(line))
    
    df = pd.DataFrame(records)
    print(f"Loaded {len(df)} records.")

    print("Step 2: Preprocessing tweets...")
    df["cleaned_text"] = df["text"].apply(clean_tweet)
    
    # Save cleaned dataframe
    cleaned_csv_path = os.path.join(PROCESSED_DIR, "cleaned_tweets.csv")
    df.to_csv(cleaned_csv_path, index=False)

    # Train / Test split
    X = df["cleaned_text"]
    y_raw = df["sentiment"]

    label_encoder, y = encode_labels(y_raw)
    
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    # Save train/test CSVs
    train_df = pd.DataFrame({"text": X_train, "sentiment": label_encoder.inverse_transform(y_train)})
    test_df = pd.DataFrame({"text": X_test, "sentiment": label_encoder.inverse_transform(y_test)})
    
    train_df.to_csv(os.path.join(PROCESSED_DIR, "train.csv"), index=False)
    test_df.to_csv(os.path.join(PROCESSED_DIR, "test.csv"), index=False)

    print("Step 3: Vectorizing text with TF-IDF...")
    vectorizer = create_vectorizer(max_features=5000, ngram_range=(1, 2))
    X_train_vec = vectorizer.fit_transform(X_train)
    X_test_vec = vectorizer.transform(X_test)

    print("Step 4: Training Logistic Regression Model with Balanced Weights...")
    model = LogisticRegression(C=1.0, max_iter=1000, random_state=42, class_weight='balanced')
    model.fit(X_train_vec, y_train)

    print("Step 5: Evaluating Model...")
    y_pred = model.predict(X_test_vec)
    acc = accuracy_score(y_test, y_pred)
    print(f"Test Accuracy: {acc * 100:.2f}%")
    print(classification_report(y_test, y_pred, target_names=label_encoder.classes_))

    print("Step 6: Saving artifacts...")
    save_artifact(model, os.path.join(MODELS_DIR, "sentiment_model.pkl"))
    save_artifact(vectorizer, os.path.join(MODELS_DIR, "vectorizer.pkl"))
    save_artifact(label_encoder, os.path.join(MODELS_DIR, "label_encoder.pkl"))

    print("Training pipeline completed successfully!")

if __name__ == "__main__":
    train_sentiment_model()
