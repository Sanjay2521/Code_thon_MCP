import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center">
      <div className="max-w-4xl mx-auto text-center text-white px-6">
        <h1 className="text-5xl font-bold mb-6">Skill Assessment Platform</h1>
        <p className="text-xl mb-8 opacity-90">
          Evaluate and enhance your skills with AI-powered assessments
        </p>
        <div className="space-x-4">
          <button
            onClick={() => navigate('/login')}
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Get Started
          </button>
          <button
            onClick={() => navigate('/register')}
            className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition"
          >
            Sign Up
          </button>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
            <h3 className="text-xl font-semibold mb-3">AI-Powered</h3>
            <p>Advanced AI evaluation for accurate skill assessment</p>
          </div>
          <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
            <h3 className="text-xl font-semibold mb-3">Multi-Modal</h3>
            <p>Various assessment types: AI, Viva, and self-evaluation</p>
          </div>
          <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
            <h3 className="text-xl font-semibold mb-3">Real-time</h3>
            <p>Instant feedback and scoring with detailed analytics</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;