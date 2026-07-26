import React from 'react';
import { Smile, Frown, Meh, Sparkles, CheckCircle2 } from 'lucide-react';

export default function SentimentCard({ result }) {
  if (!result) return null;

  const { text, cleaned_text, sentiment, confidence, probabilities } = result;

  const getSentimentDetails = (sent) => {
    switch (sent.toLowerCase()) {
      case 'positive':
        return {
          icon: <Smile size={32} color="#34d399" />,
          badgeClass: 'badge-positive',
          label: 'Positive Sentiment',
          color: '#34d399'
        };
      case 'negative':
        return {
          icon: <Frown size={32} color="#f87171" />,
          badgeClass: 'badge-negative',
          label: 'Negative Sentiment',
          color: '#f87171'
        };
      default:
        return {
          icon: <Meh size={32} color="#fbbf24" />,
          badgeClass: 'badge-neutral',
          label: 'Neutral Sentiment',
          color: '#fbbf24'
        };
    }
  };

  const details = getSentimentDetails(sentiment);
  const confidencePct = Math.round(confidence * 100);

  return (
    <div className="glass-panel" style={{ padding: '24px', marginTop: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {details.icon}
          <div>
            <span className={`badge ${details.badgeClass}`}>
              {details.label}
            </span>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Confidence Score: <strong style={{ color: details.color }}>{confidencePct}%</strong>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          <Sparkles size={14} color="var(--accent-blue)" /> ML Analyzed
        </div>
      </div>

      <div style={{
        background: 'rgba(0,0,0,0.3)',
        padding: '16px',
        borderRadius: 'var(--radius-md)',
        borderLeft: `4px solid ${details.color}`,
        marginBottom: '20px'
      }}>
        <p style={{ fontSize: '1rem', fontStyle: 'italic', color: '#e2e8f0' }}>
          "{text}"
        </p>
        {cleaned_text && (
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            <strong>Cleaned text:</strong> {cleaned_text}
          </div>
        )}
      </div>

      {probabilities && (
        <div>
          <h4 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>
            Probability Distribution
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {Object.entries(probabilities).map(([cls, prob]) => {
              const pct = Math.round(prob * 100);
              const barColor = cls === 'positive' ? '#10b981' : cls === 'negative' ? '#ef4444' : '#f59e0b';
              return (
                <div key={cls} style={{ fontSize: '0.82rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
                    <span style={{ textTransform: 'capitalize', color: 'var(--text-secondary)' }}>{cls}</span>
                    <span style={{ fontWeight: '600', color: '#f1f5f9' }}>{pct}%</span>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.06)', height: '6px', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{
                      width: `${pct}%`,
                      height: '100%',
                      background: barColor,
                      transition: 'width 0.5s ease-out'
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
