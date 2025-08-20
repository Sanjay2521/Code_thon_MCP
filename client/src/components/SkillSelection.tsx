import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.tsx';
import { skillsAPI } from '../utils/api.ts';

const SkillSelection: React.FC = () => {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();
  const [selectedSkills, setSelectedSkills] = useState<{[key: number]: number}>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadSkills = async () => {
      try {
        const response = await skillsAPI.getAll();
        dispatch({ type: 'SET_SKILLS', payload: response.data });
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: 'Failed to load skills' });
      }
    };
    loadSkills();
  }, [dispatch]);

  const handleSkillSelect = (skillId: number, proficiency: number) => {
    setSelectedSkills(prev => ({
      ...prev,
      [skillId]: proficiency
    }));
  };

  const handleSubmit = async () => {
    const skillIds = Object.keys(selectedSkills).map(Number);
    const proficiencyLevels = Object.values(selectedSkills);

    if (skillIds.length === 0) {
      dispatch({ type: 'SET_ERROR', payload: 'Please select at least one skill' });
      return;
    }

    try {
      setLoading(true);
      await skillsAPI.selectSkills(skillIds, proficiencyLevels);
      navigate('/skills/evaluation');
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to save skills' });
    } finally {
      setLoading(false);
    }
  };

  const skillsByCategory = state.skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as {[key: string]: typeof state.skills});

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Select Your Primary Skills</h1>
          <p className="text-gray-600 mt-2">Choose skills you want to assess and rate your proficiency level</p>
        </div>

        <div className="space-y-8">
          {Object.entries(skillsByCategory).map(([category, skills]) => (
            <div key={category} className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4 text-blue-600">{category}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {skills.map((skill) => (
                  <div key={skill.id} className="border rounded-lg p-4">
                    <h3 className="font-medium mb-2">{skill.name}</h3>
                    <p className="text-sm text-gray-600 mb-3">{skill.description}</p>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium">Proficiency:</span>
                      {[1, 2, 3, 4, 5].map((level) => (
                        <button
                          key={level}
                          onClick={() => handleSkillSelect(skill.id, level)}
                          className={`w-8 h-8 rounded-full border-2 text-sm font-medium ${
                            selectedSkills[skill.id] === level
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'border-gray-300 hover:border-blue-400'
                          }`}
                        >
                          {level}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={handleSubmit}
            disabled={loading || Object.keys(selectedSkills).length === 0}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Saving...' : 'Continue to Evaluation'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SkillSelection;