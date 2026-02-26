
import React, { useState, useEffect } from 'react';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import Explore from './pages/Explore';
import Messages from './pages/Messages';
import MyTrips from './pages/MyTrips';
import CreateTrip from './pages/CreateTrip';
import Profile from './pages/Profile';
import TripDetails from './pages/TripDetails';
import Settings from './pages/Settings';
import Activity from './pages/Activity';
import Review from './pages/Review';
import Layout from './components/Layout';
import { AppView } from '../types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Handle simple navigation
  const navigate = (view: AppView) => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    navigate('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    navigate('landing');
  };

  // Views that don't need the authenticated layout wrapper
  const isAuthPage = ['landing', 'login', 'onboarding'].includes(currentView);

  const renderView = () => {
    switch (currentView) {
      case 'landing':
        return <Landing onStart={() => navigate('login')} />;
      case 'login':
        return <Login onLogin={handleLogin} onRegister={() => navigate('onboarding')} />;
      case 'onboarding':
        return <Onboarding onComplete={() => navigate('dashboard')} />;
      case 'dashboard':
        return <Dashboard navigate={navigate} />;
      case 'explore':
        return <Explore navigate={navigate} />;
      case 'messages':
        return <Messages navigate={navigate} />;
      case 'my-trips':
        return <MyTrips navigate={navigate} />;
      case 'create-trip':
        return <CreateTrip navigate={navigate} onCancel={() => navigate('my-trips')} />;
      case 'profile':
        return <Profile navigate={navigate} />;
      case 'trip-details':
        return <TripDetails navigate={navigate} />;
      case 'settings':
        return <Settings navigate={navigate} onLogout={handleLogout} />;
      case 'activity':
        return <Activity navigate={navigate} />;
      case 'review':
        return <Review onComplete={() => navigate('dashboard')} />;
      default:
        return <Landing onStart={() => navigate('login')} />;
    }
  };

  return (
    <div className="min-h-screen">
      {isAuthPage ? (
        renderView()
      ) : (
        <Layout currentView={currentView} navigate={navigate} onLogout={handleLogout}>
          {renderView()}
        </Layout>
      )}
    </div>
  );
};

export default App;
