import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

interface Question {
  question: string;
  answer: string;
}

const Interview: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { questions = [], skillName = '', jobTitle = '', jobDescription = '' } = location.state || {};
  
  const [userAnswers, setUserAnswers] = useState<string[]>(new Array(questions.length).fill(''));
  const [showAnswers, setShowAnswers] = useState<boolean[]>(new Array(questions.length).fill(false));

  const handleAnswerChange = (index: number, answer: string) => {
    const newAnswers = [...userAnswers];
    newAnswers[index] = answer;
    setUserAnswers(newAnswers);
  };

  const toggleAnswer = (index: number) => {
    const newShowAnswers = [...showAnswers];
    newShowAnswers[index] = !newShowAnswers[index];
    setShowAnswers(newShowAnswers);
  };

  const calculateScore = (userAnswer: string, expectedAnswer: string): number => {
    if (!userAnswer.trim()) return 0;
    
    const userWords = userAnswer.toLowerCase().split(/\s+/);
    const expectedWords = expectedAnswer.toLowerCase().split(/\s+/);
    
    let matchCount = 0;
    userWords.forEach(word => {
      if (expectedWords.some(expectedWord => 
        expectedWord.includes(word) || word.includes(expectedWord)
      )) {
        matchCount++;
      }
    });
    
    const matchPercentage = (matchCount / Math.max(userWords.length, expectedWords.length)) * 100;
    return Math.min(matchPercentage, 100);
  };

  const finishInterview = () => {
    const results = questions.map((question: Question, index: number) => {
      const score = calculateScore(userAnswers[index], question.answer);
      return {
        question: question.question,
        userAnswer: userAnswers[index],
        expectedAnswer: question.answer,
        score: Math.round(score)
      };
    });
    
    const totalScore = Math.round(results.reduce((sum, result) => sum + result.score, 0) / results.length);
    
    navigate('/result', { 
      state: { 
        results, 
        totalScore, 
        skillName, 
        jobTitle, 
        jobDescription 
      } 
    });
  };

  if (!questions.length) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">No questions available</h2>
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
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h1 className="text-2xl font-bold mb-2">{skillName} Self Assessment</h1>
          <p className="text-gray-600 mb-1"><strong>Job Title:</strong> {jobTitle}</p>
          <p className="text-gray-600 mb-4"><strong>Job Description:</strong> {jobDescription}</p>
          <p className="text-sm text-gray-500">Answer all 10 questions below. Click 'Ans' to reveal the expected answer.</p>
        </div>

        <div className="space-y-6">
          {questions.map((question: Question, index: number) => (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4">
                {index + 1}. {question.question}
              </h2>
              
              <textarea
                value={userAnswers[index]}
                onChange={(e) => handleAnswerChange(index, e.target.value)}
                placeholder="Type your answer here..."
                className="w-full h-24 p-3 border rounded-lg resize-none mb-4"
              />
              

            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={finishInterview}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 text-lg"
          >
            Submit Assessment
          </button>
        </div>
      </div>
    </div>
  );
};

export default Interview;