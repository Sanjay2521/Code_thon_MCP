import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5002/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  register: (email: string, password: string, role?: string) =>
    api.post('/auth/register', { email, password, role }),
};

export const skillsAPI = {
  getAll: () => api.get('/skills'),
  selectSkills: (skillIds: number[], proficiencyLevels: number[]) =>
    api.post('/skills/select', { skillIds, proficiencyLevels }),
  getUserSkills: (userId: number) => api.get(`/skills/user/${userId}`),
  updateAssignment: (skillId: number, assigned_correctly: boolean) =>
    api.put(`/skills/assignment/${skillId}`, { assigned_correctly }),
};

export const assessmentAPI = {
  create: (skillId: number, type: string, questions: any[]) =>
    api.post('/assessments/create', { skillId, type, questions }),
  submit: (assessmentId: number, answers: any[], score: number) =>
    api.put(`/assessments/${assessmentId}/submit`, { answers, score }),
  getUserAssessments: (userId: number) => api.get(`/assessments/user/${userId}`),
  getScores: (userId: number) => api.get(`/assessments/score/${userId}`),
};

export const llmAPI = {
  generateQuestions: (skillName: string, difficulty: string, count?: number) =>
    api.post('/llm/generate-questions', { skillName, difficulty, count }),
  evaluateAnswer: (question: string, answer: string, skillName: string) =>
    api.post('/llm/evaluate-answer', { question, answer, skillName }),
  chat: (message: string, context: string) =>
    api.post('/llm/chat', { message, context }),
};

export default api;