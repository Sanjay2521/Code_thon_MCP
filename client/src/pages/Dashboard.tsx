import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext.tsx';
import EmptyDashboard from '../components/EmptyDashboard.tsx';
import SkillProfile from '../components/SkillProfile.tsx';
import JobDetails from '../components/ResumeUpload.tsx';

const Dashboard: React.FC = () => {
  const { state, dispatch } = useApp();
  const [scores] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  useEffect(() => {
    // Simulate loading and set mock data
    const timer = setTimeout(() => {
      if (state.user) {
        // Set mock user skills for the logged-in user
        dispatch({ 
          type: 'SET_USER_SKILLS', 
          payload: [
            { id: 1, skill_id: 1, name: 'JavaScript', category: 'Programming', proficiency_level: 4 },
            { id: 2, skill_id: 2, name: 'React', category: 'Frontend', proficiency_level: 3 },
            { id: 3, skill_id: 3, name: 'Node.js', category: 'Backend', proficiency_level: 3 }
          ]
        });
      }
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [state.user, dispatch]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (state.userSkills.length === 0) {
    return <EmptyDashboard />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back, {state.user?.email}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h2 className="text-xl font-semibold mb-4">Assessment Progress</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {state.userSkills.map((skill) => (
                  <div key={skill.id} className="border rounded-lg p-4">
                    <h3 className="font-medium">{skill.name}</h3>
                    <p className="text-sm text-gray-600">{skill.category}</p>
                    <div className="mt-2">
                      <div className="flex justify-between text-sm">
                        <span>Proficiency</span>
                        <span>{skill.proficiency_level}/5</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${(skill.proficiency_level / 5) * 100}%` }}
                        ></div>
                      </div>
                      <button
                        onClick={() => setSelectedSkill(skill.name)}
                        className="mt-2 w-full bg-green-600 text-white py-1 px-2 rounded text-sm hover:bg-green-700"
                      >
                        Self Assessment
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {scores.length > 0 && (
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl font-semibold mb-4">Assessment Scores</h2>
                <div className="space-y-4">
                  {scores.map((score, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <div>
                        <h3 className="font-medium">{score.name}</h3>
                        <p className="text-sm text-gray-600">{score.category}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-600">
                          {Math.round(score.average_score)}%
                        </div>
                        <div className="text-sm text-gray-600">
                          {score.assessment_count} assessments
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <SkillProfile />
          </div>
        </div>
      </div>
      
      <JobDetails
        isOpen={!!selectedSkill}
        onClose={() => setSelectedSkill(null)}
        skillName={selectedSkill || ''}
      />
    </div>
  );
};

export default Dashboard;