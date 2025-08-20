import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

interface ResultItem {
  question: string;
  userAnswer: string;
  expectedAnswer: string;
  score: number;
}

const Result: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { results = [], totalScore = 0, skillName = '', jobTitle = '', jobDescription = '' } = location.state || {};

  const isSelected = totalScore >= 75;
  
  const getFeedback = () => {
    if (totalScore >= 90) return "Excellent performance! You have demonstrated strong expertise.";
    if (totalScore >= 75) return "Good performance! You have solid understanding of the concepts.";
    if (totalScore >= 50) return "Average performance. Consider reviewing key concepts.";
    return "Below average performance. Significant improvement needed.";
  };

  if (!results.length) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">No results available</h2>
          <button 
            onClick={() => navigate('/dashboard')}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Result Header */}
        <div className={`rounded-lg shadow p-6 mb-6 text-center ${isSelected ? 'bg-green-100 border-green-500' : 'bg-red-100 border-red-500'} border-l-4`}>
          <h1 className="text-3xl font-bold mb-4">Assessment Results</h1>
          <div className="mb-4">
            <div className={`text-6xl font-bold ${isSelected ? 'text-green-600' : 'text-red-600'}`}>
              {totalScore}%
            </div>
            <p className="text-lg text-gray-700 mt-2">{skillName} Assessment</p>
          </div>
          
          <div className={`text-xl font-semibold p-4 rounded ${isSelected ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
            {isSelected ? '🎉 Congratulations! You are SELECTED!' : '❌ Sorry, you are NOT SELECTED'}
          </div>
          
          <div className="mt-4 text-gray-700">
            <p><strong>Job Title:</strong> {jobTitle}</p>
            <p><strong>Job Description:</strong> {jobDescription}</p>
          </div>
        </div>

        {/* Feedback */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-3">Feedback</h2>
          <p className="text-gray-700">{getFeedback()}</p>
        </div>

        {/* Detailed Results */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Question-wise Results</h2>
          <div className="space-y-6">
            {results.map((result: ResultItem, index: number) => (
              <div key={index} className="border-b pb-4 last:border-b-0">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-medium text-lg flex-1">
                    Q{index + 1}: {result.question}
                  </h3>
                  <span className={`px-3 py-1 rounded text-sm font-semibold ${
                    result.score >= 75 ? 'bg-green-100 text-green-800' :
                    result.score >= 50 ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {result.score}%
                  </span>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4 mt-3">
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">Your Answer:</h4>
                    <div className="p-3 bg-blue-50 rounded border">
                      <p className="text-gray-800">{result.userAnswer || 'No answer provided'}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">Expected Answer:</h4>
                    <div className="p-3 bg-green-50 rounded border">
                      <p className="text-gray-800">{result.expectedAnswer}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="text-center">
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 text-lg mr-4"
          >
            Back to Dashboard
          </button>
          <button
            onClick={() => window.print()}
            className="bg-gray-600 text-white px-8 py-3 rounded-lg hover:bg-gray-700 text-lg"
          >
            Print Results
          </button>
        </div>
      </div>
    </div>
  );
};

export default Result;