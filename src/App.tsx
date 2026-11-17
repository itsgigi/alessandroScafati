import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Homepage from './pages/Homepage';
import EventsPage from './pages/EventsPage';
import EventDetailPage from './pages/EventDetailPage';
import CurriculumPage from './pages/CurriculumPage';
import BookPage from './pages/BookPage';
import PressPage from './pages/PressPage';
import PressDetailsPage from './pages/PressDetailsPage';
import ComingSoonPage from './pages/ComingSoonPage';
import ComingSoonDetailsPage from './pages/ComingSoonDetailsPage';
import ContattiPage from './pages/ContattiPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import CastingPage from './pages/CastingPage';
import ShowreelPage from './pages/ShowreelPage';
import { Analytics } from '@vercel/analytics/react';
import { MotionConfig } from 'framer-motion';
import './App.css';
import Header from './components/navigation/Header';
import Footer from './components/navigation/Footer';

const App = () => {
  return (
    <MotionConfig reducedMotion="user">
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/casting" element={<CastingPage />} />
        <Route path="/showreel" element={<ShowreelPage />} />
        <Route path="/eventi" element={<EventsPage />} />
        <Route path="/eventi/:eventId" element={<EventDetailPage />} />
        <Route path="/curriculum" element={<CurriculumPage />} />
        <Route path="/book" element={<BookPage />} />
        <Route path="/press" element={<PressPage />} />
        <Route path="/press/:articleId" element={<PressDetailsPage />} />
        <Route path="/coming-soon" element={<ComingSoonPage />} />
        <Route path="/coming-soon/:projectId" element={<ComingSoonDetailsPage />} />
        <Route path="/contatti" element={<ContattiPage />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
      </Routes>
      <Footer />
      <Analytics />
    </Router>
    </MotionConfig>
  );
};

export default App;