import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Resources from './pages/Resources';
import SafeStatus from './pages/SafeStatus';
import EmergencyContacts from './pages/EmergencyContacts';
import MapPage from './pages/MapPage';
import { ToastProvider } from './components/ToastProvider';
import './App.css';

function App() {
  return (
    <Router>
      <ToastProvider>
        <div className="app-container">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/map" element={<MapPage />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/safe-status" element={<SafeStatus />} />
              <Route path="/contacts" element={<EmergencyContacts />} />
              {/* Add more routes here as we build them */}
            </Routes>
          </main>
        </div>
      </ToastProvider>
    </Router>
  );
}

export default App;
