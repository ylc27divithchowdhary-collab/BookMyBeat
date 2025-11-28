import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ArtistDirectory from './pages/ArtistDirectory';
import ArtistProfile from './pages/ArtistProfile';
import ArtistOnboard from './pages/ArtistOnboard';
import BookingFlow from './pages/BookingFlow';
import AdminDashboard from './pages/AdminDashboard';
import SignIn from './pages/SignIn';
import ArtistDashboard from './pages/ArtistDashboard';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-dark text-white selection:bg-electric selection:text-white">
      <Navbar />
      <main className="flex-grow pt-16">
        {children}
      </main>
      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/artists" element={<ArtistDirectory />} />
          <Route path="/artist/:id" element={<ArtistProfile />} />
          <Route path="/artist-onboard" element={<ArtistOnboard />} />
          <Route path="/book" element={<BookingFlow />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/artist-dashboard" element={<ArtistDashboard />} />
          <Route path="/terms" element={<div className="p-20 text-center">Terms of Service Placeholder</div>} />
          <Route path="/privacy" element={<div className="p-20 text-center">Privacy Policy Placeholder</div>} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;