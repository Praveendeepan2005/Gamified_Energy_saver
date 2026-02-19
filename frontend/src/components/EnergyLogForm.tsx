import React, { useState } from 'react';
import { energyService } from '../services';

interface EnergyLogFormProps {
  onSuccess: (message: string) => void;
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
      onSuccess(result.motivationalMessage);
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
        <h3 className="card-title">📊 Log Today's Energy Usage</h3>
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
            style={{ marginTop: '16px' }}
            disabled={loading}
          >
            {loading ? 'Logging...' : '✅ Log Energy'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EnergyLogForm;
