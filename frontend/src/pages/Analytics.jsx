import React, { useState, useEffect } from 'react';
import Chart from '../components/Chart';
import { getAnalyticsSummary } from '../services/api';
import { Activity, Smile, Frown, Meh, ShieldCheck } from 'lucide-react';

export default function Analytics() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const data = await getAnalyticsSummary();
        setSummary(data);
      } catch (err) {
        console.error("Failed to load analytics summary", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();
  }, []);

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '2rem', fontFamily: 'var(--font-heading)' }}>
          Sentiment Analytics & Insights
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Aggregate sentiment metrics, class distributions, and confidence accuracy breakdown.
        </p>
      </div>

      {/* Summary KPI Cards */}
      {summary && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          <div className="glass-panel" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Total Analyzed</span>
              <Activity size={20} color="var(--accent-blue)" />
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: '700', fontFamily: 'var(--font-heading)' }}>
              {summary.total_predictions}
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Positive Tweets</span>
              <Smile size={20} color="#34d399" />
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: '700', fontFamily: 'var(--font-heading)', color: '#34d399' }}>
              {summary.positive_count} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>({summary.positive_percentage}%)</span>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Negative Tweets</span>
              <Frown size={20} color="#f87171" />
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: '700', fontFamily: 'var(--font-heading)', color: '#f87171' }}>
              {summary.negative_count} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>({summary.negative_percentage}%)</span>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Neutral Tweets</span>
              <Meh size={20} color="#fbbf24" />
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: '700', fontFamily: 'var(--font-heading)', color: '#fbbf24' }}>
              {summary.neutral_count} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>({summary.neutral_percentage}%)</span>
            </div>
          </div>
        </div>
      )}

      {/* Recharts Component */}
      <Chart summaryData={summary} />
    </div>
  );
}
