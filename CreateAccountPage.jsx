import React, { useState } from 'react';

export default function CreateAccountPage({ onSuccess, onHome }) {
  const [form, setForm] = useState({
    fullName: 'Marry Doe',
    phone: 'Marry Doe',
    email: 'Marry Doe',
    password: 'Marry Doe',
    company: 'Marry Doe',
    isAgency: 'yes',
  });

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
    <div className="page form-page">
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

      <h1>Create your<br/>PopX account</h1>

      <div className="form-group">
        <label>Full Name<span className="required">*</span></label>
        <input type="text" name="fullName" value={form.fullName}
          onChange={handleChange} placeholder="Marry Doe"/>
      </div>
      <div className="form-group">
        <label>Phone number<span className="required">*</span></label>
        <input type="tel" name="phone" value={form.phone}
          onChange={handleChange} placeholder="Marry Doe"/>
      </div>
      <div className="form-group">
        <label>Email address<span className="required">*</span></label>
        <input type="email" name="email" value={form.email}
          onChange={handleChange} placeholder="Marry Doe"/>
      </div>
      <div className="form-group">
        <label>Password <span className="required">*</span></label>
        <input type="password" name="password" value={form.password}
          onChange={handleChange} placeholder="Marry Doe"/>
      </div>
      <div className="form-group">
        <label>Company name</label>
        <input type="text" name="company" value={form.company}
          onChange={handleChange} placeholder="Marry Doe"/>
      </div>
      <div className="form-group">
        <p className="radio-group-label">
          Are you an Agency?<span className="required">*</span>
        </p>
        <div className="radio-options">
          <label className="radio-option">
            <input type="radio" name="isAgency" value="yes"
              checked={form.isAgency === 'yes'} onChange={handleChange}/> Yes
          </label>
          <label className="radio-option">
            <input type="radio" name="isAgency" value="no"
              checked={form.isAgency === 'no'} onChange={handleChange}/> No
          </label>
        </div>
      </div>

      <button className="btn-primary" style={{marginTop: 24}}
        onClick={() => onSuccess(form)}>
        Create Account
      </button>
    </div>
  );
}