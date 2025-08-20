import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.tsx';
import { assessmentAPI, llmAPI } from '../utils/api.ts';
import { Question, Answer } from '../types/index.ts';

const AssessmentFlow: React.FC = () => {
  const { skillId, type } = useParams<{ skillId: string; type: 'ai' | 'viva' | 'candidate' }>();
  const { state } = useApp();
  const navigate = useNavigate();
  
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (skillId && type) {
      generateQuestions();
    }
  }, [skillId, type]);

  const generateQuestions = async () => {
    try {
      const skill = state.userSkills.find(s => s.id === Number(skillId));
      if (!skill) return;

      const difficulty = skill.proficiency_level <= 2 ? 'beginner' : 
                        skill.proficiency_level <= 4 ? 'intermediate' : 'advanced';

      const response = await llmAPI.generateQuestions(skill.name, difficulty, 5);
      setQuestions(response.data.questions.map((q: any, index: number) => ({
        ...q,
        id: `q${index}`,
        type: 'multiple-choice'
      })));
    } catch (error) {
      console.error('Failed to generate questions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (answer: string | number) => {
    const newAnswer: Answer = {
      questionId: questions[currentQuestion].id,
      answer
    };

    setAnswers(prev => {
      const existing = prev.findIndex(a => a.questionId === newAnswer.questionId);
      if (existing >= 0) {
        const updated = [...prev];
        updated[existing] = newAnswer;
        return updated;
      }
      return [...prev, newAnswer];
    });
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const submitAssessment = async () => {
    try {
      setSubmitting(true);
      
      // Calculate score
      let totalScore = 0;
      for (let i = 0; i < answers.length; i++) {
        const question = questions.find(q => q.id === answers[i].questionId);
        if (question && question.correct === answers[i].answer) {
          totalScore += 20; // 20 points per correct answer
        }
      }

      // Create assessment
      const assessmentResponse = await assessmentAPI.create(
        Number(skillId),
        type!,
        questions
      );

      // Submit answers
      await assessmentAPI.submit(
        assessmentResponse.data.id,
        answers,
        totalScore
      );

      navigate('/dashboard');
    } catch (error) {
      console.error('Failed to submit assessment:', error);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>Generating questions...</p>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Failed to generate questions. Please try again.</p>
          <button
            onClick={() => navigate('/dashboard')}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const currentAnswer = answers.find(a => a.questionId === question.id);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow p-8">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h1 className="text-2xl font-bold">Assessment - {type?.toUpperCase()}</h1>
              <span className="text-sm text-gray-600">
                Question {currentQuestion + 1} of {questions.length}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">{question.question}</h2>
            
            {question.type === 'multiple-choice' && question.options && (
              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    className={`w-full text-left p-4 border rounded-lg transition ${
                      currentAnswer?.answer === index
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-300 hover:border-blue-400'
                    }`}
                  >
                    <span className="font-medium mr-3">{String.fromCharCode(65 + index)}.</span>
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-between">
            <button
              onClick={prevQuestion}
              disabled={currentQuestion === 0}
              className="px-6 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            {currentQuestion === questions.length - 1 ? (
              <button
                onClick={submitAssessment}
                disabled={submitting || answers.length !== questions.length}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Submitting...' : 'Submit Assessment'}
              </button>
            ) : (
              <button
                onClick={nextQuestion}
                disabled={!currentAnswer}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssessmentFlow;