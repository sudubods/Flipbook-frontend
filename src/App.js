import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import FlipbookPage from './pages/FlipbookPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/view/:id" element={<FlipbookPage />} />
      </Routes>
    </Router>
  );
}

export default App;
