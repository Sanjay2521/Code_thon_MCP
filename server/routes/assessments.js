const express = require('express');
const { memoryDB } = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.post('/create', authenticateToken, async (req, res) => {
  try {
    const { skillId, type, questions } = req.body;
    const userId = req.user.userId;
    
    const newAssessment = {
      id: memoryDB.assessments.length + 1,
      user_id: userId,
      skill_id: skillId,
      type,
      questions,
      answers: null,
      score: null,
      completed: false,
      created_at: new Date()
    };
    
    memoryDB.assessments.push(newAssessment);
    res.status(201).json(newAssessment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:assessmentId/submit', authenticateToken, async (req, res) => {
  try {
    const { answers, score } = req.body;
    
    const assessment = memoryDB.assessments.find(a => a.id == req.params.assessmentId);
    if (assessment) {
      assessment.answers = answers;
      assessment.score = score;
      assessment.completed = true;
    }
    
    res.json({ message: 'Assessment submitted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/user/:userId', authenticateToken, async (req, res) => {
  try {
    const userAssessments = memoryDB.assessments
      .filter(a => a.user_id == req.params.userId)
      .map(a => {
        const skill = memoryDB.skills.find(s => s.id === a.skill_id);
        return { ...a, skill_name: skill?.name };
      });
    
    res.json(userAssessments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/score/:userId', authenticateToken, async (req, res) => {
  try {
    const userAssessments = memoryDB.assessments.filter(
      a => a.user_id == req.params.userId && a.completed
    );
    
    const scoresBySkill = {};
    userAssessments.forEach(a => {
      const skill = memoryDB.skills.find(s => s.id === a.skill_id);
      if (!scoresBySkill[a.skill_id]) {
        scoresBySkill[a.skill_id] = {
          name: skill?.name,
          category: skill?.category,
          scores: [],
          assessment_count: 0
        };
      }
      scoresBySkill[a.skill_id].scores.push(a.score);
      scoresBySkill[a.skill_id].assessment_count++;
    });
    
    const result = Object.values(scoresBySkill).map(skill => ({
      ...skill,
      average_score: skill.scores.reduce((a, b) => a + b, 0) / skill.scores.length
    }));
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;