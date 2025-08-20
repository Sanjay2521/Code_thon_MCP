import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.tsx';

const SkillProfile: React.FC = () => {
  const { state } = useApp();
  const navigate = useNavigate();

  const startAssessment = (skillId: number, type: 'ai' | 'viva' | 'candidate') => {
    navigate(`/assessment/${skillId}/${type}`);
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-semibold mb-4">Skill Profile</h2>
      
      {state.userSkills.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-600 mb-4">No skills selected yet</p>
          <button
            onClick={() => navigate('/skills/select')}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            Select Skills
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {state.userSkills.map((skill) => (
            <div key={skill.id} className="border rounded-lg p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-medium">{skill.name}</h3>
                  <p className="text-sm text-gray-600">{skill.category}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs ${
                  skill.assigned_correctly 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {skill.assigned_correctly ? 'Verified' : 'Pending'}
                </span>
              </div>
              
              <div className="mb-3">
                <div className="flex justify-between text-sm mb-1">
                  <span>Self-assessed level</span>
                  <span>{skill.proficiency_level}/5</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${(skill.proficiency_level / 5) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700">Start Assessment:</p>
                <div className="flex space-x-2">
                  <button
                    onClick={() => startAssessment(skill.id, 'ai')}
                    className="flex-1 bg-purple-600 text-white py-2 px-3 rounded text-sm hover:bg-purple-700"
                  >
                    AI
                  </button>
                  <button
                    onClick={() => startAssessment(skill.id, 'viva')}
                    className="flex-1 bg-green-600 text-white py-2 px-3 rounded text-sm hover:bg-green-700"
                  >
                    Viva
                  </button>
                  <button
                    onClick={() => startAssessment(skill.id, 'candidate')}
                    className="flex-1 bg-blue-600 text-white py-2 px-3 rounded text-sm hover:bg-blue-700"
                  >
                    Self
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SkillProfile;