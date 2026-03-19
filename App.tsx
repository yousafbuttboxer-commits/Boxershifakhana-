import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import Home from './pages/Home';
import Treatments from './pages/Treatments';
import About from './pages/About';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import Login from './pages/Login';
import { PageRoute } from './types';
import { AuthProvider, useAuth } from './context/AuthContext';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Component to protect routes
const RequireAuth: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Redirect to login but save the attempted location
    return <Navigate to={PageRoute.LOGIN} state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

// Layout with Navbar/Footer (only for authenticated pages)
const AuthenticatedLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-stone-50">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <ChatWidget />
      <Footer />
    </div>
  );
};

const AppContent: React.FC = () => {
  return (
    <Routes>
      <Route path={PageRoute.LOGIN} element={<Login />} />
      
      {/* Protected Routes */}
      <Route path={PageRoute.HOME} element={
        <RequireAuth>
          <AuthenticatedLayout>
            <Home />
          </AuthenticatedLayout>
        </RequireAuth>
      } />
      
      <Route path={PageRoute.TREATMENTS} element={
        <RequireAuth>
          <AuthenticatedLayout>
            <Treatments />
          </AuthenticatedLayout>
        </RequireAuth>
      } />
      
      <Route path={PageRoute.ABOUT} element={
        <RequireAuth>
          <AuthenticatedLayout>
            <About />
          </AuthenticatedLayout>
        </RequireAuth>
      } />
      
      <Route path={PageRoute.CONTACT} element={
        <RequireAuth>
          <AuthenticatedLayout>
            <Contact />
          </AuthenticatedLayout>
        </RequireAuth>
      } />
      
      <Route path={PageRoute.ADMIN} element={
        <RequireAuth>
          <AuthenticatedLayout>
            <Admin />
          </AuthenticatedLayout>
        </RequireAuth>
      } />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <AppContent />
      </Router>
    </AuthProvider>
  );
};

export default App;
