import React, { useState } from 'react';
import WelcomePage from './pages/WelcomePage.jsx';
import CreateAccountPage from './pages/CreateAccountPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';

const PAGES = {
  WELCOME: 'welcome',
  CREATE_ACCOUNT: 'create_account',
  LOGIN: 'login',
  PROFILE: 'profile',
};

export default function App() {
  const [currentPage, setCurrentPage] = useState(PAGES.WELCOME);
  const [user, setUser] = useState(null);

  const navigate = (page) => setCurrentPage(page);

  const handleCreateAccountSuccess = (formData) => {
    setUser(formData);
    navigate(PAGES.PROFILE);
  };

  const handleLoginSuccess = (formData) => {
    setUser({
      fullName: 'Marry Doe',
      email: formData.email || 'Marry@Gmail.Com',
    });
    navigate(PAGES.PROFILE);
  };

  const renderPage = () => {
    switch (currentPage) {
      case PAGES.WELCOME:
        return <WelcomePage
          onCreateAccount={() => navigate(PAGES.CREATE_ACCOUNT)}
          onLogin={() => navigate(PAGES.LOGIN)}
        />;
      case PAGES.CREATE_ACCOUNT:
        return <CreateAccountPage onSuccess={handleCreateAccountSuccess} />;
      case PAGES.LOGIN:
        return <LoginPage onLogin={handleLoginSuccess} />;
      case PAGES.PROFILE:
        return <ProfilePage user={user} />;
      default:
        return null;
    }
  };

  return <div className="phone-wrapper">{renderPage()}</div>;
}