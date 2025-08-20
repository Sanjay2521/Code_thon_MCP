const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'skill_assessment',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'password',
}).on('error', (err) => {
  console.error('Database connection error:', err);
});

// In-memory storage for development
const memoryDB = {
  users: [
    {
      id: 1,
      email: 'ABC@gmail.com',
      password: '$2a$10$lNwcKEwRI94v7YcEzrotdOFpXu60Q860.y6xPlguswLTd8IDOn1nO', // bcrypt hash for '123'
      role: 'candidate',
      created_at: new Date()
    }
  ],
  skills: [
    { id: 1, name: 'JavaScript', category: 'Programming', description: 'JavaScript programming language' },
    { id: 2, name: 'React', category: 'Frontend', description: 'React framework' },
    { id: 3, name: 'Node.js', category: 'Backend', description: 'Node.js runtime' },
    { id: 4, name: 'Python', category: 'Programming', description: 'Python programming language' },
    { id: 5, name: 'SQL', category: 'Database', description: 'Database query language' }
  ],
  userSkills: [
    { id: 1, user_id: 1, skill_id: 1, proficiency_level: 4, assigned_correctly: true, created_at: new Date() },
    { id: 2, user_id: 1, skill_id: 2, proficiency_level: 3, assigned_correctly: true, created_at: new Date() },
    { id: 3, user_id: 1, skill_id: 3, proficiency_level: 3, assigned_correctly: true, created_at: new Date() }
  ],
  assessments: [
    {
      id: 1,
      user_id: 1,
      skill_id: 1,
      type: 'ai',
      questions: [{ question: 'What is JavaScript?', options: ['Language', 'Framework'], correct: 0 }],
      answers: [0],
      score: 85,
      completed: true,
      created_at: new Date()
    }
  ]
};

const initDB = async () => {
  console.log('Using in-memory database for development');
  console.log('Default user: ABC@gmail.com / password: 123');
  return Promise.resolve();
};

module.exports = { pool, initDB, memoryDB };