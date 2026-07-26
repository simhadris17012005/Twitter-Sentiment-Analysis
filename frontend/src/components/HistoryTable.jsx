import React, { useState } from 'react';
import { Trash2, Search, Calendar, Tag, AlertCircle } from 'lucide-react';

export default function HistoryTable({ history, onDeleteItem }) {
  const [filterText, setFilterText] = useState('');
  const [selectedSentiment, setSelectedSentiment] = useState('all');

  if (!history || history.length === 0) {
    return (
      <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
        <AlertCircle size={36} style={{ marginBottom: '12px', opacity: 0.5 }} />
        <p>No sentiment analysis history recorded yet. Analyze a tweet above to get started!</p>
      </div>
    );
  }

  const filteredHistory = history.filter((item) => {
    const matchesText = item.text.toLowerCase().includes(filterText.toLowerCase());
    const matchesSentiment = selectedSentiment === 'all' || item.sentiment.toLowerCase() === selectedSentiment;
    return matchesText && matchesSentiment;
  });

  const getBadge = (sentiment) => {
    switch (sentiment.toLowerCase()) {
      case 'positive':
        return <span className="badge badge-positive">Positive</span>;
      case 'negative':
        return <span className="badge badge-negative">Negative</span>;
      default:
        return <span className="badge badge-neutral">Neutral</span>;
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '24px', marginTop: '24px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', gap: '12px' }}>
        <h3 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-heading)' }}>
          Analysis Logs History ({filteredHistory.length})
        </h3>
        
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {/* Search Filter */}
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search logs..."
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              style={{
                background: 'rgba(0,0,0,0.3)',
                border: '1px solid var(--border-glass)',
                padding: '8px 12px 8px 36px',
                borderRadius: 'var(--radius-sm)',
                color: '#fff',
                fontSize: '0.85rem',
                outline: 'none'
              }}
            />
          </div>

          {/* Sentiment Filter */}
          <select
            value={selectedSentiment}
            onChange={(e) => setSelectedSentiment(e.target.value)}
            style={{
              background: 'rgba(0,0,0,0.3)',
              border: '1px solid var(--border-glass)',
              padding: '8px 12px',
              borderRadius: 'var(--radius-sm)',
              color: '#fff',
              fontSize: '0.85rem',
              outline: 'none'
            }}
          >
            <option value="all">All Sentiments</option>
            <option value="positive">Positive</option>
            <option value="negative">Negative</option>
            <option value="neutral">Neutral</option>
          </select>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--text-secondary)' }}>
              <th style={{ padding: '12px 16px' }}>Text</th>
              <th style={{ padding: '12px 16px' }}>Sentiment</th>
              <th style={{ padding: '12px 16px' }}>Confidence</th>
              <th style={{ padding: '12px 16px' }}>Source</th>
              <th style={{ padding: '12px 16px' }}>Timestamp</th>
              <th style={{ padding: '12px 16px', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredHistory.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                <td style={{ padding: '14px 16px', maxWidth: '300px', wordBreak: 'break-word', color: '#e2e8f0' }}>
                  {item.text}
                </td>
                <td style={{ padding: '14px 16px' }}>
                  {getBadge(item.sentiment)}
                </td>
                <td style={{ padding: '14px 16px', fontWeight: '600' }}>
                  {Math.round(item.confidence * 100)}%
                </td>
                <td style={{ padding: '14px 16px', color: 'var(--text-muted)' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: 'rgba(255,255,255,0.04)', padding: '4px 8px', borderRadius: '4px' }}>
                    <Tag size={12} /> {item.source || 'single'}
                  </span>
                </td>
                <td style={{ padding: '14px 16px', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                  {item.created_at ? new Date(item.created_at).toLocaleString() : 'Just now'}
                </td>
                <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                  <button
                    onClick={() => onDeleteItem(item.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                      padding: '4px',
                      borderRadius: '4px',
                      transition: 'color 0.2s'
                    }}
                    title="Delete log"
                  >
                    <Trash2 size={16} color="#ef4444" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
