import React from 'react';

export default function ProfilePage({ user, onHome }) {
  const displayName = user?.fullName || 'Marry Doe';
  const displayEmail = user?.email || 'Marry@Gmail.Com';

  const HomeIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
      <path d="M3 9.5L12 3L21 9.5V20C21 20.5523 20.5523 21 20 21H15V15H9V21H4C3.44772 21 3 20.5523 3 20V9.5Z"
        stroke="#6C25FF" strokeWidth="2" strokeLinejoin="round"/>
    </svg>
  );

  return (
    <div className="page profile-page">
      <div style={{
        display: 'flex', alignItems: 'center', gap: '12px',
        padding: '16px 20px', borderBottom: '1px solid #EBEBEB',
        background: '#FFFFFF'
      }}>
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
        <h2 style={{ fontSize: '17px', fontWeight: '600', color: '#111' }}>
          Account Settings
        </h2>
      </div>

      <div className="profile-card">
        <div className="avatar-wrapper">
          <img src="https://i.pravatar.cc/150?img=47" alt="Profile"/>
          <button className="avatar-edit-btn">
            <svg viewBox="0 0 24 24" fill="white" width="14" height="14">
              <path d="M12 15.5A3.5 3.5 0 0 1 8.5 12 3.5 3.5 0 0 1 12 8.5a3.5 3.5 0 0 1 3.5 3.5 3.5 3.5 0 0 1-3.5 3.5m7.43-2.92c.04-.36.07-.73.07-1.08s-.03-.73-.07-1.08l2.11-1.63c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.63c-.04.35-.07.72-.07 1.08s.03.73.07 1.08L2.46 13.37c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.58 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.62z"/>
            </svg>
          </button>
        </div>
        <div className="profile-info">
          <h3>{displayName}</h3>
          <p>{displayEmail}</p>
        </div>
      </div>

      <hr className="profile-divider"/>
      <div className="profile-bio">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
        Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
      </div>
    </div>
  );
}