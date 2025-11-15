// src/App.jsx
import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import Interview from './components/Interview';
import Writing from './components/Writing';
import Resume from './components/Resume';
import History from './components/History';

function App() {
  const [showHistory, setShowHistory] = useState(false);

  return (
    <>
      <header className="app-header">
        <div className="header-content">
          <h1>🚀 CareerSim AI</h1>
          <p className="header-tagline">Your AI-Powered Career Preparation Platform</p>
        </div>
        <button onClick={() => setShowHistory(!showHistory)} className="btn-history">
          {showHistory ? '← Back to App' : '📊 Show Interview History'}
        </button>
      </header>

      {showHistory ? (
        <History />
      ) : (
        <main>
          <Resume />
          <div className="features-grid">
            <Interview />
            <Writing />
          </div>
          <Dashboard />
        </main>
      )}
    </>
  );
}

export default App;