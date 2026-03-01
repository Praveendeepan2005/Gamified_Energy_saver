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

        {/* LEFT PANE - BLUE/CYAN GRADIENT */}
        <div className="auth-split-left">
          <div className="auth-brand">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Jeevan tech
          </div>

          <div className="auth-left-content">
            <h2>Smart Payroll Management</h2>
            <p>
              Streamline your HR operations, automate salary processing, and manage employee data efficiently with our comprehensive solution.
            </p>

            <div className="auth-features">
              <div className="auth-feature">
                <span>①</span> Salary Automation
              </div>
              <div className="auth-feature">
                <span>👥</span> Employee Mgmt
              </div>
              <div className="auth-feature">
                <span>📊</span> Smart Reports
              </div>
              <div className="auth-feature">
                <span>🛡️</span> Secure Data
              </div>
            </div>
          </div>

          <div className="left-footer">
            © {new Date().getFullYear()} Jeevan Tech Digital Innovations. All Rights Reserved.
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
              >
                {loading ? 'Authenticating...' : 'Sign In'}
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
    </div>
  );
};

export default Login;
