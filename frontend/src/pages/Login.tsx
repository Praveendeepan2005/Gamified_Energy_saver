import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { validateEmail } from '../utils/validation';
import './Auth.css';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [generalError, setGeneralError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  // Real-time validation
  useEffect(() => {
    const newErrors: Record<string, string> = {};

    if (email && !validateEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
    } else if (!email && touched.email) {
      newErrors.email = 'Email address is required';
    }

    if (!password && touched.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    setIsFormValid(email !== '' && password !== '' && Object.keys(newErrors).length === 0);
  }, [email, password, touched]);

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    setGeneralError('');
    setLoading(true);

    try {
      await login(email, password);
      setSuccessMsg('Login successful! Welcome back.');
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err: any) {
      setGeneralError(err.response?.data?.error || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-split-layout">

        {/* LEFT PANE - GREEN GRADIENT */}
        <div className="auth-split-left">

          {/* ── Energy Particle Background ── */}
          <div className="auth-particles">

            {/* Floating lightning bolts */}
            {[
              { left: '8%', bottom: '-5%', size: 28, delay: '0s', dur: '7s' },
              { left: '22%', bottom: '-5%', size: 18, delay: '1.5s', dur: '9s' },
              { left: '40%', bottom: '-5%', size: 34, delay: '3s', dur: '6s' },
              { left: '58%', bottom: '-5%', size: 20, delay: '0.8s', dur: '8s' },
              { left: '72%', bottom: '-5%', size: 26, delay: '2.2s', dur: '7.5s' },
              { left: '85%', bottom: '-5%', size: 16, delay: '4s', dur: '10s' },
              { left: '14%', bottom: '-5%', size: 22, delay: '5s', dur: '8.5s' },
              { left: '64%', bottom: '-5%', size: 30, delay: '1s', dur: '6.5s' },
            ].map((b, i) => (
              <div key={i} className="energy-bolt" style={{
                left: b.left, bottom: b.bottom,
                animationDelay: b.delay, animationDuration: b.dur
              }}>
                <svg width={b.size} height={b.size} viewBox="0 0 24 24">
                  <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
                </svg>
              </div>
            ))}

            {/* Pulsing energy rings */}
            {[
              { left: '15%', top: '30%', size: 60, delay: '0s', dur: '4s' },
              { left: '70%', top: '20%', size: 80, delay: '1.5s', dur: '5s' },
              { left: '45%', top: '65%', size: 50, delay: '3s', dur: '4.5s' },
            ].map((r, i) => (
              <div key={i} className="energy-ring" style={{
                left: r.left, top: r.top,
                width: r.size, height: r.size,
                marginLeft: -r.size / 2, marginTop: -r.size / 2,
                animationDelay: r.delay, animationDuration: r.dur
              }} />
            ))}

            {/* Drifting orbs */}
            {[
              { left: '5%', top: '15%', size: 180, dur: '6s', delay: '0s' },
              { left: '75%', top: '55%', size: 120, dur: '8s', delay: '2s' },
              { left: '50%', top: '5%', size: 200, dur: '10s', delay: '1s' },
              { left: '80%', top: '80%', size: 90, dur: '7s', delay: '3.5s' },
            ].map((o, i) => (
              <div key={i} className="energy-orb" style={{
                left: o.left, top: o.top,
                width: o.size, height: o.size,
                animationDuration: o.dur, animationDelay: o.delay
              }} />
            ))}

          </div>
          {/* ── /Energy Particle Background ── */}

          <div className="auth-brand">
            <div className="auth-brand-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="auth-brand-text">
              <span className="brand-gamified">Gamified</span><span className="brand-energy"> Energy</span>
            </div>
          </div>

          <div className="auth-left-content">
            <h2>Smart Energy Management</h2>
            <p>
              Streamline your family's daily energy conservation, automate tracking, and manage usage efficiency with our comprehensive gamified solution.
            </p>

            <div className="auth-features">
              <div className="auth-feature">
                <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ width: 18, height: 18 }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></span> Usage Automation
              </div>
              <div className="auth-feature">
                <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ width: 18, height: 18 }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg></span> Family Mgmt
              </div>
              <div className="auth-feature">
                <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ width: 18, height: 18 }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg></span> Smart Reports
              </div>
              <div className="auth-feature">
                <span><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ width: 18, height: 18 }}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg></span> Secure Data
              </div>
            </div>
          </div>

          <div className="left-footer" style={{ marginTop: 'auto' }}>
            © {new Date().getFullYear()} Gamified Energy. All Rights Reserved.
          </div>
        </div>

        {/* RIGHT PANE - WHITE WITH FLOATING CARD */}
        <div className="auth-split-right">

          <div className="auth-header-top">
            <h1>Welcome Back</h1>
            <p>Please log in to your account</p>
          </div>

          <div className="auth-card fade-in">

            {generalError && <div className="alert alert-error">{generalError}</div>}
            {successMsg && <div className="alert alert-success"><span>✅</span> {successMsg}</div>}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-with-icon">
                  <svg className="left-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <input
                    type="email"
                    className={`form-input ${touched.email && errors.email ? 'is-invalid' : ''}`}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => handleBlur('email')}
                    required
                    placeholder="family@example.com"
                  />
                </div>
                {touched.email && errors.email && <span className="field-error">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <div className="input-with-icon password-input-wrapper">
                  <svg className="left-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <input
                    type={showPassword ? "text" : "password"}
                    className={`form-input ${touched.password && errors.password ? 'is-invalid' : ''}`}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onBlur={() => handleBlur('password')}
                    required
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    )}
                  </button>
                </div>
                {touched.password && errors.password && <span className="field-error">{errors.password}</span>}
              </div>

              <Link to="/forgot-password" className="forgot-password">Forgot Password?</Link>

              <button
                type="submit"
                className="btn btn-primary btn-full"
                disabled={loading || !isFormValid}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
              >
                {loading ? (
                  <>
                    <div className="spinner-small"></div>
                    Authenticating...
                  </>
                ) : 'LOG IN'}
              </button>
            </form>

            <div className="auth-footer">
              <p>
                Don't have an account? <Link to="/register">Register here</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div >
  );
};

export default Login;
