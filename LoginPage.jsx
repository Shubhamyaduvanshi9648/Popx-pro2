import React, { useState } from 'react';

export default function LoginPage({ onLogin, onHome }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const isActive = form.email.trim() !== '' && form.password.trim() !== '';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const HomeIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
      <path d="M3 9.5L12 3L21 9.5V20C21 20.5523 20.5523 21 20 21H15V15H9V21H4C3.44772 21 3 20.5523 3 20V9.5Z"
        stroke="#6C25FF" strokeWidth="2" strokeLinejoin="round"/>
    </svg>
  );

  return (
    <div className="page login-page">
      <div className="top-nav">
        <button
          style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            background: '#F0EAFF', border: 'none', borderRadius: '20px',
            padding: '7px 14px 7px 10px', cursor: 'pointer',
            fontSize: '13px', fontWeight: '600', color: '#6C25FF',
            fontFamily: 'Poppins, sans-serif'
          }}
          onClick={() => onHome()}
        >
          <HomeIcon /> Home
        </button>
      </div>

      <h1>Signin to your<br/>PopX account</h1>
      <p className="subtitle">
        Lorem ipsum dolor sit amet,<br/>consectetur adipiscing elit,
      </p>

      <div className="form-group">
        <label>Email Address</label>
        <input type="email" name="email" value={form.email}
          onChange={handleChange} placeholder="Enter email address"/>
      </div>
      <div className="form-group">
        <label>Password</label>
        <input type="password" name="password" value={form.password}
          onChange={handleChange} placeholder="Enter password"/>
      </div>

      <button
        className={`btn-login${isActive ? ' active' : ''}`}
        onClick={() => isActive && onLogin(form)}
        disabled={!isActive}>
        Login
      </button>
    </div>
  );
}