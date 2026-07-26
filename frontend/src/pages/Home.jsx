import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Cpu, ShieldCheck, Zap, ArrowRight, BarChart2 } from 'lucide-react';

export default function Home() {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
      {/* Hero Section */}
      <div style={{ textAlign: 'center', padding: '60px 20px', position: 'relative' }}>
        <div className="badge badge-positive" style={{ marginBottom: '16px' }}>
          <Sparkles size={14} /> Production-Ready Sentiment Classifier
        </div>
        <h1 style={{
          fontSize: '3.5rem',
          fontWeight: '700',
          lineHeight: '1.15',
          marginBottom: '20px',
          background: 'linear-gradient(135deg, #ffffff 30%, #38bdf8 70%, #a855f7 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Real-Time Twitter Sentiment Analysis & Intelligence
        </h1>
        <p style={{
          fontSize: '1.25rem',
          color: 'var(--text-secondary)',
          maxWidth: '750px',
          margin: '0 auto 36px',
          lineHeight: '1.6'
        }}>
          Analyze public sentiment, brand mentions, and social conversations instantly using our machine learning pipeline paired with FastAPI & React.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
          <Link to="/dashboard" className="btn-primary" style={{ padding: '14px 32px', fontSize: '1.05rem' }}>
            Open Analysis Dashboard <ArrowRight size={18} />
          </Link>
          <Link to="/analytics" className="btn-secondary" style={{ padding: '14px 28px', fontSize: '1.05rem' }}>
            View Analytics
          </Link>
        </div>
      </div>

      {/* Feature Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginTop: '40px' }}>
        <div className="glass-panel" style={{ padding: '28px' }}>
          <div style={{ background: 'rgba(56, 189, 248, 0.15)', padding: '12px', borderRadius: '12px', width: 'fit-content', marginBottom: '16px' }}>
            <Cpu size={28} color="var(--accent-blue)" />
          </div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>TF-IDF + ML Pipeline</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5' }}>
            Preprocessed with custom regex cleaning, tokenization, and trained using scikit-learn Logistic Regression for fast inference.
          </p>
        </div>

        <div className="glass-panel" style={{ padding: '28px' }}>
          <div style={{ background: 'rgba(168, 85, 247, 0.15)', padding: '12px', borderRadius: '12px', width: 'fit-content', marginBottom: '16px' }}>
            <Zap size={28} color="var(--accent-purple)" />
          </div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>FastAPI REST Backend</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5' }}>
            Asynchronous Python API server powering single predictions, batch operations, and live Twitter hashtag queries.
          </p>
        </div>

        <div className="glass-panel" style={{ padding: '28px' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.15)', padding: '12px', borderRadius: '12px', width: 'fit-content', marginBottom: '16px' }}>
            <BarChart2 size={28} color="var(--positive-color)" />
          </div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>Interactive Visualizations</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5' }}>
            Recharts pie and distribution graphs displaying sentiment ratios, historical trends, and confidence scores.
          </p>
        </div>
      </div>
    </div>
  );
}
