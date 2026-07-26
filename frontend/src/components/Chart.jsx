import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

export default function Chart({ summaryData }) {
  if (!summaryData) return null;

  const pieData = [
    { name: 'Positive', value: summaryData.positive_count, color: '#10b981' },
    { name: 'Negative', value: summaryData.negative_count, color: '#ef4444' },
    { name: 'Neutral', value: summaryData.neutral_count, color: '#f59e0b' },
  ].filter(d => d.value > 0);

  const barData = [
    { name: 'Positive', percentage: summaryData.positive_percentage, fill: '#10b981' },
    { name: 'Negative', percentage: summaryData.negative_percentage, fill: '#ef4444' },
    { name: 'Neutral', percentage: summaryData.neutral_percentage, fill: '#f59e0b' },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', marginTop: '20px' }}>
      {/* Pie Chart */}
      <div className="glass-panel" style={{ padding: '20px', height: '340px' }}>
        <h3 style={{ fontSize: '1rem', marginBottom: '10px', color: 'var(--text-primary)' }}>
          Overall Sentiment Breakdown
        </h3>
        <ResponsiveContainer width="100%" height="85%">
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={5}
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ background: '#0f172a', border: '1px solid var(--border-glass)', borderRadius: '8px', color: '#fff' }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart */}
      <div className="glass-panel" style={{ padding: '20px', height: '340px' }}>
        <h3 style={{ fontSize: '1rem', marginBottom: '10px', color: 'var(--text-primary)' }}>
          Sentiment Percentage Distribution (%)
        </h3>
        <ResponsiveContainer width="100%" height="85%">
          <BarChart data={barData} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" domain={[0, 100]} />
            <Tooltip
              contentStyle={{ background: '#0f172a', border: '1px solid var(--border-glass)', borderRadius: '8px', color: '#fff' }}
            />
            <Bar dataKey="percentage" radius={[6, 6, 0, 0]}>
              {barData.map((entry, index) => (
                <Cell key={`bar-${index}`} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
