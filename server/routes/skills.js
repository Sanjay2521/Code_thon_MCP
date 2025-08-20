const express = require('express');
const { memoryDB } = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    res.json(memoryDB.skills);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/select', authenticateToken, async (req, res) => {
  try {
    const { skillIds, proficiencyLevels } = req.body;
    const userId = req.user.userId;
    
    // Clear existing selections
    memoryDB.userSkills = memoryDB.userSkills.filter(us => us.user_id !== userId);
    
    // Insert new selections
    for (let i = 0; i < skillIds.length; i++) {
      memoryDB.userSkills.push({
        id: memoryDB.userSkills.length + 1,
        user_id: userId,
        skill_id: skillIds[i],
        proficiency_level: proficiencyLevels[i],
        assigned_correctly: false,
        created_at: new Date()
      });
    }
    
    res.json({ message: 'Skills selected successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/user/:userId', authenticateToken, async (req, res) => {
  try {
    const userSkills = memoryDB.userSkills
      .filter(us => us.user_id == req.params.userId)
      .map(us => {
        const skill = memoryDB.skills.find(s => s.id === us.skill_id);
        return { ...us, ...skill };
      });
    
    res.json(userSkills);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/assignment/:skillId', authenticateToken, async (req, res) => {
  try {
    const { assigned_correctly } = req.body;
    const userId = req.user.userId;
    
    const userSkill = memoryDB.userSkills.find(
      us => us.user_id === userId && us.skill_id == req.params.skillId
    );
    
    if (userSkill) {
      userSkill.assigned_correctly = assigned_correctly;
    }
    
    res.json({ message: 'Skill assignment updated' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;