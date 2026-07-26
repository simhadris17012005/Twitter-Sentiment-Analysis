import React, { useState } from 'react';
import { Send, Search, Layers, Loader2, Sparkles } from 'lucide-react';

export default function TweetInput({ onAnalyzeSingle, onAnalyzeBatch, onSearchTwitter, loading }) {
  const [mode, setMode] = useState('single'); // 'single', 'batch', 'twitter'
  const [text, setText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) return;

    if (mode === 'single' && text.trim()) {
      onAnalyzeSingle(text);
    } else if (mode === 'batch' && text.trim()) {
      const lines = text.split('\n').filter(l => l.trim().length > 0);
      onAnalyzeBatch(lines);
    } else if (mode === 'twitter' && searchQuery.trim()) {
      onSearchTwitter(searchQuery);
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '24px' }}>
      {/* Mode Switcher */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button
          onClick={() => setMode('single')}
          className={mode === 'single' ? 'btn-primary' : 'btn-secondary'}
          style={{ padding: '8px 16px', fontSize: '0.88rem' }}
        >
          Single Tweet
        </button>
        <button
          onClick={() => setMode('batch')}
          className={mode === 'batch' ? 'btn-primary' : 'btn-secondary'}
          style={{ padding: '8px 16px', fontSize: '0.88rem' }}
        >
          <Layers size={14} /> Batch Mode
        </button>
        <button
          onClick={() => setMode('twitter')}
          className={mode === 'twitter' ? 'btn-primary' : 'btn-secondary'}
          style={{ padding: '8px 16px', fontSize: '0.88rem' }}
        >
          <Search size={14} /> Twitter Search
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        {mode === 'twitter' ? (
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
              Search Hashtag or Keyword on Twitter:
            </label>
            <div style={{ display: 'flex', gap: '12px' }}>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="e.g. #AI, ChatGPT, iPhone15, Tesla"
                style={{
                  flex: 1,
                  background: 'rgba(0,0,0,0.4)',
                  border: '1px solid var(--border-glass)',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                  color: '#fff',
                  fontSize: '0.95rem',
                  outline: 'none'
                }}
              />
              <button type="submit" className="btn-primary" disabled={loading || !searchQuery.trim()}>
                {loading ? <Loader2 size={18} className="animate-spin" /> : <Search size={18} />}
                Search & Analyze
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                {mode === 'single' ? 'Enter Tweet / Text to analyze:' : 'Enter multiple tweets (one per line):'}
              </label>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                {text.length} characters
              </span>
            </div>
            <textarea
              rows={mode === 'single' ? 4 : 6}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={
                mode === 'single'
                  ? 'Type or paste a tweet here... e.g. "Loving the fast performance and sleek design!"'
                  : 'Great service today!\nWorst delay ever...\nStandard news update.'
              }
              style={{
                width: '100%',
                background: 'rgba(0,0,0,0.4)',
                border: '1px solid var(--border-glass)',
                padding: '14px',
                borderRadius: 'var(--radius-md)',
                color: '#fff',
                fontSize: '0.95rem',
                outline: 'none',
                resize: 'vertical',
                fontFamily: 'inherit'
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '14px' }}>
              <button type="submit" className="btn-primary" disabled={loading || !text.trim()}>
                {loading ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
                {mode === 'single' ? 'Analyze Sentiment' : 'Process Batch Sentiment'}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
