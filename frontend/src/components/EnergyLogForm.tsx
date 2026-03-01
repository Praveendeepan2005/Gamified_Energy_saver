import React, { useState } from 'react';
import { energyService } from '../services';

interface EnergyLogFormProps {
  onSuccess: (message: string, resultData?: any) => void;
}

const EnergyLogForm: React.FC<EnergyLogFormProps> = ({ onSuccess }) => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [unitsConsumed, setUnitsConsumed] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!unitsConsumed || parseFloat(unitsConsumed) <= 0) {
      setError('Please enter a valid number');
      return;
    }

    setLoading(true);

    try {
      const result = await energyService.logEnergy(date, parseFloat(unitsConsumed));
      onSuccess(result.motivationalMessage, result);
      setUnitsConsumed('');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to log energy. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">
          <svg className="card-icon-svg" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          Log Today's Energy Usage
        </h3>
      </div>
      <div className="card-body">
        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="grid grid-2" style={{ gap: '16px' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Date</label>
              <input
                type="date"
                className="form-input"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                max={new Date().toISOString().split('T')[0]}
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Units Consumed (kWh)</label>
              <input
                type="number"
                step="0.1"
                className="form-input"
                value={unitsConsumed}
                onChange={(e) => setUnitsConsumed(e.target.value)}
                placeholder="e.g., 15.5"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{
              marginTop: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              justifyContent: 'center'
            }}
            disabled={loading}
          >
            {loading ? 'Logging...' : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                Log Energy
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EnergyLogForm;
