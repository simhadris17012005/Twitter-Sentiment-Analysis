import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.preprocessing import LabelEncoder
import joblib

def create_vectorizer(max_features=5000, ngram_range=(1, 2)):
    """
    Creates and returns a TF-IDF Vectorizer instance.
    """
    return TfidfVectorizer(max_features=max_features, ngram_range=ngram_range)

def encode_labels(labels):
    """
    Encodes string target labels into numeric IDs.
    """
    encoder = LabelEncoder()
    encoded = encoder.fit_transform(labels)
    return encoder, encoded

def save_artifact(obj, filepath: str):
    joblib.dump(obj, filepath)

def load_artifact(filepath: str):
    return joblib.load(filepath)
