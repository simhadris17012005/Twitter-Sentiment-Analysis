import sys
import os

sys.path.append(os.path.join(os.path.dirname(__file__), "..", "..", "ml_pipeline", "src"))
from preprocessing import clean_tweet

def test_clean_tweet_urls():
    text = "Great news! Check out https://example.com/test for more info"
    cleaned = clean_tweet(text)
    assert "https" not in cleaned
    assert "example" not in cleaned

def test_clean_tweet_mentions():
    text = "Hello @user123 hope you are having a fantastic day!"
    cleaned = clean_tweet(text)
    assert "@user123" not in cleaned
    assert "user123" not in cleaned
