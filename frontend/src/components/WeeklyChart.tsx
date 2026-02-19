import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { EnergyLog } from '../types';

interface WeeklyChartProps {
  logs: EnergyLog[];
}

const WeeklyChart: React.FC<WeeklyChartProps> = ({ logs }) => {
  // Prepare data for chart (reverse to show oldest first)
  const chartData = [...logs].reverse().map((log) => ({
    date: new Date(log.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    units: log.units_consumed,
    score: log.calculated_score,
  }));

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">📈 Weekly Energy Trend</h3>
      </div>
      <div className="card-body">
        {chartData.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
            <p>No data yet. Start logging your energy usage!</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  background: 'white', 
                  border: '1px solid #d1fae5',
                  borderRadius: '8px' 
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="units" 
                stroke="#10b981" 
                strokeWidth={3}
                name="Units (kWh)"
                dot={{ fill: '#10b981', r: 5 }}
              />
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#3b82f6" 
                strokeWidth={2}
                name="Score"
                dot={{ fill: '#3b82f6', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default WeeklyChart;
