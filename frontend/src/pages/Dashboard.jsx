import React, { useState, useEffect } from 'react';
import TweetInput from '../components/TweetInput';
import SentimentCard from '../components/SentimentCard';
import HistoryTable from '../components/HistoryTable';
import {
  predictSingleText,
  predictBatchTexts,
  searchTwitterPredict,
  getPredictionHistory,
  deleteHistoryItem
} from '../services/api';

export default function Dashboard() {
  const [currentResult, setCurrentResult] = useState(null);
  const [batchResults, setBatchResults] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchHistory = async () => {
    try {
      const logs = await getPredictionHistory(0, 50);
      setHistory(logs);
    } catch (err) {
      console.error("Failed to load history logs", err);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleSinglePrediction = async (text) => {
    setLoading(true);
    setError(null);
    setBatchResults([]);
    try {
      const res = await predictSingleText(text);
      setCurrentResult(res);
      fetchHistory();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to predict sentiment');
    } finally {
      setLoading(false);
    }
  };

  const handleBatchPrediction = async (texts) => {
    setLoading(true);
    setError(null);
    setCurrentResult(null);
    try {
      const results = await predictBatchTexts(texts);
      setBatchResults(results);
      if (results.length > 0) {
        setCurrentResult(results[0]);
      }
      fetchHistory();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed batch prediction');
    } finally {
      setLoading(false);
    }
  };

  const handleTwitterSearch = async (query) => {
    setLoading(true);
    setError(null);
    setCurrentResult(null);
    try {
      const results = await searchTwitterPredict(query);
      setBatchResults(results);
      if (results.length > 0) {
        setCurrentResult(results[0]);
      }
      fetchHistory();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed Twitter query prediction');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteItem = async (id) => {
    try {
      await deleteHistoryItem(id);
      setHistory(history.filter(item => item.id !== id));
    } catch (err) {
      console.error("Failed to delete log item", err);
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '2rem', fontFamily: 'var(--font-heading)' }}>
          Sentiment Analysis Workspace
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Enter a tweet, batch text lines, or query live Twitter topics to compute ML sentiment scores.
        </p>
      </div>

      {error && (
        <div style={{
          background: 'rgba(239, 68, 68, 0.15)',
          border: '1px solid rgba(239, 68, 68, 0.4)',
          color: '#f87171',
          padding: '14px',
          borderRadius: 'var(--radius-md)',
          marginBottom: '20px'
        }}>
          {error}
        </div>
      )}

      {/* Input Component */}
      <TweetInput
        onAnalyzeSingle={handleSinglePrediction}
        onAnalyzeBatch={handleBatchPrediction}
        onSearchTwitter={handleTwitterSearch}
        loading={loading}
      />

      {/* Single or Primary Result */}
      {currentResult && <SentimentCard result={currentResult} />}

      {/* Batch Results Grid */}
      {batchResults.length > 1 && (
        <div style={{ marginTop: '24px' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '14px', fontFamily: 'var(--font-heading)' }}>
            Batch Query Results ({batchResults.length})
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
            {batchResults.map((item, idx) => (
              <div
                key={idx}
                className="glass-panel"
                style={{ padding: '16px', cursor: 'pointer' }}
                onClick={() => setCurrentResult(item)}
              >
                <div style={{ fontSize: '0.85rem', color: '#e2e8f0', marginBottom: '10px' }}>
                  "{item.text}"
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className={`badge badge-${item.sentiment}`}>
                    {item.sentiment}
                  </span>
                  <span style={{ fontSize: '0.8rem', fontWeight: '600' }}>
                    {Math.round(item.confidence * 100)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* History Log Table */}
      <HistoryTable history={history} onDeleteItem={handleDeleteItem} />
    </div>
  );
}
