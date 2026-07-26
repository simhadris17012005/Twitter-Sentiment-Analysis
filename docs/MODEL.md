# ML Model Documentation - Twitter Sentiment Analysis

## Pipeline Architecture
1. **Raw Dataset**: Extracted Twitter tweets stored in `ml_pipeline/data/raw/twitter_sentiment_raw.jsonl`.
2. **Text Preprocessing**:
   - Lowercasing text
   - Regex URL stripping (`http://...`, `https://...`)
   - Regex Twitter `@handle` removal
   - Hashtag symbol stripping (`#tag` -> `tag`)
   - Punctuation & digit removal
3. **Feature Vectorization**:
   - `TfidfVectorizer` (unigrams + bigrams `(1, 2)`, max 5,000 features).
4. **Model Classifier**:
   - `LogisticRegression(C=1.0, max_iter=1000)` multi-class classifier.
5. **Artifact Exports**:
   - `sentiment_model.pkl`
   - `vectorizer.pkl`
   - `label_encoder.pkl`
