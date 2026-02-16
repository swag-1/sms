import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

export default function LoginPage() {
  const navigate = useNavigate();

  // --- 1. STATE MANAGEMENT ---
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState('student'); // Controls UI tabs
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // --- 2. INPUT HANDLER ---
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // --- 3. SUBMIT LOGIC ---
  // const handleLogin = async (e) => {
  //   e.preventDefault();
  //   setError('');
  //   setLoading(true);

  //   try {
  //     const response = await fetch('http://localhost:5000/api/login', {
  //       method: 'POST',
  //       headers: {
  //         'Content-Type': 'application/json',
  //       },
  //       body: JSON.stringify({
  //         email: formData.email,
  //         password: formData.password
  //         // Note: The 'role' is usually determined by the DB, 
  //         // but you can send role if your backend requires it.
  //       }),
  //     });

  //     const data = await response.json();

  //     if (!response.ok) {
  //       throw new Error(data.message || 'Authentication failed');
  //     }

  //     // --- 4. HANDLE SUCCESS ---
  //     // Store the token for future requests
  //     localStorage.setItem('token', data.token);
  //     localStorage.setItem('userRole', data.user.role);

  //     // Redirect based on role
  //     if (data.user.role === 'admin') {
  //       navigate('/dashboard');
  //     } else {
  //       navigate('/');
  //     }

  //   } catch (err) {
  //     setError(err.message);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleLogin = async (e) => {
  e.preventDefault();
  setError('');
  setLoading(true);

  try {
    const response = await fetch('http://localhost:5000/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: formData.email,
        password: formData.password
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Authentication failed');
    }

    // --- SUCCESS LOGIC ---
    localStorage.setItem('token', data.token);
    localStorage.setItem('userRole', data.user.role);

    // Redirect based on role from backend
    const role = data.user.role;

    if (role === 'admin') {
      navigate('/dashboard');
    } else if (role === 'teacher') {
      navigate('/t-dashboard');
    } else {
      navigate('/'); // Default for students
    }

  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="login-container">
      {/* LEFT SIDE: DECORATIVE */}
      <div className="login-visual">
        <div className="visual-content">
          <div className="login-logo">
            <Award size={40} />
            <span>Beacon Academy</span>
          </div>
          <h1>Welcome Back to Excellence.</h1>
          <p>Access your academic dashboard, track progress, and stay connected with our community.</p>
        </div>
        <div className="visual-footer">
          <p>© 2026 Beacon Academy International Portal</p>
        </div>
      </div>

      {/* RIGHT SIDE: FORM */}
      <div className="login-form-area">
        <div className="form-box">
          <div className="form-header">
            <h2>Sign In</h2>
            <p>Please enter your credentials to continue</p>
            {error && <div className="error-banner">{error}</div>}
          </div>

          {/* ROLE SELECTOR */}
          <div className="role-tabs">
            {['student', 'teacher', 'parent'].map((r) => (
              <button 
                key={r}
                type="button"
                className={role === r ? 'active' : ''} 
                onClick={() => setRole(r)}
              >
                {r.charAt(0).toUpperCase() + r.slice(1)}
              </button>
            ))}
          </div>

          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label>Institutional Email</label>
              <div className="input-wrapper">
                <Mail size={18} className="input-icon" />
                <input 
                  name="email"
                  type="email" 
                  placeholder="name@beaconacademy.edu" 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
              </div>
            </div>

            <div className="input-group">
              <label>Password</label>
              <div className="input-wrapper">
                <Lock size={18} className="input-icon" />
                <input 
                  name="password"
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••" 
                  value={formData.password}
                  onChange={handleChange}
                  required 
                />
                <button 
                  type="button" 
                  className="eye-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="form-footer">
              <label className="remember-me">
                <input 
                  name="rememberMe"
                  type="checkbox" 
                  checked={formData.rememberMe}
                  onChange={handleChange}
                />
                <span>Keep me logged in</span>
              </label>
              <a href="#" className="forgot-link">Forgot Password?</a>
            </div>

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? "Authenticating..." : "Login to Portal"} <ArrowRight size={18} />
            </button>
          </form>

          <div className="support-notice">
            <p>Issues logging in? Contact the <a href="#">IT Helpdesk</a></p>
          </div>
        </div>
      </div>
    </div>
  );
}