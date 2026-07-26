import re
import string

def clean_tweet(text: str) -> str:
    """
    Cleans a tweet text by removing URLs, user mentions, hashtags symbols, 
    punctuations, digits, and extra spaces.
    """
    if not isinstance(text, str):
        return ""

    # Convert to lowercase
    text = text.lower()

    # Remove URLs
    text = re.sub(r'https?://\S+|www\.\S+', '', text)

    # Remove user mentions (@username)
    text = re.sub(r'@\w+', '', text)

    # Remove hashtag symbol (#tag -> tag)
    text = re.sub(r'#(\w+)', r'\1', text)

    # Remove HTML tags
    text = re.sub(r'<.*?>', '', text)

    # Remove punctuation
    text = text.translate(str.maketrans('', '', string.punctuation))

    # Remove numbers
    text = re.sub(r'\d+', '', text)

    # Remove extra white spaces
    text = re.sub(r'\s+', ' ', text).strip()

    return text

if __name__ == "__main__":
    sample = "I love this app! Check it out at https://example.com @user #awesome"
    print("Original:", sample)
    print("Cleaned :", clean_tweet(sample))
