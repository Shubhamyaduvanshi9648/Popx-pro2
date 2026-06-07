import React from 'react';

export default function WelcomePage({ onCreateAccount, onLogin }) {
  return (
    <div className="page welcome-page">
      <div className="welcome-hero" />
      <div className="welcome-content">
        <h1>Welcome to PopX</h1>
        <p>Lorem ipsum dolor sit amet,<br/>consectetur adipiscing elit,</p>
        <button className="btn-primary" onClick={onCreateAccount}>
          Create Account
        </button>
        <button className="btn-secondary" onClick={onLogin}>
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}