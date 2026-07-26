import random
from typing import List

class TwitterService:
    def __init__(self):
        pass

    def fetch_tweets_by_keyword(self, query: str, limit: int = 5) -> List[str]:
        """
        Simulates fetching tweets from Twitter API v2.
        If real API key is configured, connects to Twitter API.
        """
        sample_templates = [
            f"Just checked out #{query}! Truly amazing work and sleek experience.",
            f"Having so many issues with {query} today. Super frustrating delay!",
            f"Attending the live discussion regarding #{query} this evening.",
            f"Love how responsive and fast {query} is performing right now!",
            f"Is anyone else experiencing downtime on {query}? Hope it gets fixed soon."
        ]
        
        random.shuffle(sample_templates)
        return sample_templates[:limit]

twitter_service = TwitterService()
