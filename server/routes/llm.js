const express = require('express');
const OpenAI = require('openai');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();
const openai = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

router.post('/generate-questions', authenticateToken, async (req, res) => {
  try {
    if (!openai) {
      return res.json({ questions: [
        { question: "What is JavaScript?", options: ["Language", "Framework", "Library", "Database"], correct: 0 },
        { question: "What is React?", options: ["Language", "Framework", "Library", "Database"], correct: 2 }
      ]});
    }
    
    const { skillName, difficulty, count = 5 } = req.body;
    
    const prompt = `Generate ${count} ${difficulty} level questions for ${skillName} skill assessment. 
    Return as JSON array with format: [{"question": "...", "options": ["A", "B", "C", "D"], "correct": 0}]`;
    
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
    });
    
    const questions = JSON.parse(completion.choices[0].message.content);
    res.json({ questions });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/evaluate-answer', authenticateToken, async (req, res) => {
  try {
    if (!openai) {
      return res.json({ score: 75, feedback: "Good answer! Keep practicing." });
    }
    
    const { question, answer, skillName } = req.body;
    
    const prompt = `Evaluate this answer for ${skillName} skill:
    Question: ${question}
    Answer: ${answer}
    
    Provide score (0-100) and feedback. Return as JSON: {"score": 85, "feedback": "..."}`;
    
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
    });
    
    const evaluation = JSON.parse(completion.choices[0].message.content);
    res.json(evaluation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/chat', authenticateToken, async (req, res) => {
  try {
    if (!openai) {
      return res.json({ response: "AI chat is not available. Please add your OpenAI API key." });
    }
    
    const { message, context } = req.body;
    
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: `You are a skill assessment assistant. Context: ${context}` },
        { role: "user", content: message }
      ],
      temperature: 0.7,
    });
    
    res.json({ response: completion.choices[0].message.content });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;