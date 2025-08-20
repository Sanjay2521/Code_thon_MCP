import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext.tsx';
import Dashboard from './pages/Dashboard.tsx';
import SkillSelection from './components/SkillSelection.tsx';
import AssessmentFlow from './components/AssessmentFlow.tsx';
import Interview from './pages/Interview.tsx';
import Result from './pages/Result.tsx';

const AppContent: React.FC = () => {
  const { state, dispatch } = useApp();

  useEffect(() => {
    // Auto-login with mock user
    dispatch({ 
      type: 'SET_USER', 
      payload: { id: 1, email: 'user@demo.com', role: 'candidate' } 
    });
  }, [dispatch]);

  return (
    <Router>
      <div className="App">
        {state.error && (
          <div className="fixed top-4 right-4 bg-red-500 text-white p-4 rounded-lg shadow-lg z-50">
            {state.error}
            <button
              onClick={() => dispatch({ type: 'SET_ERROR', payload: null })}
              className="ml-4 text-white hover:text-gray-200"
            >
              ×
            </button>
          </div>
        )}

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/skills/select" element={<SkillSelection />} />
          <Route path="/assessment/:skillId/:type" element={<AssessmentFlow />} />
          <Route path="/interview" element={<Interview />} />
          <Route path="/result" element={<Result />} />
        </Routes>
      </div>
    </Router>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;