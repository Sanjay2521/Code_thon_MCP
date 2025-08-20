# Skill Assessment Application

A production-ready skill assessment platform with AI-powered evaluations, multi-modal assessments, and real-time scoring.

## Architecture Overview

```
Landing Page → Dashboard → Empty Dashboard → Primary Skills Selection 
→ Context-Based Evaluation → Skill Assignment Check → Branching Components 
(AI, Viva, Candidate) → Scoring Mechanism → Skill Profile → LLM ChatGPT Integration 
→ Question & Answer Module
```

## Tech Stack

- **Frontend**: React 18 + TypeScript + Tailwind CSS
- **Backend**: Node.js + Express + PostgreSQL
- **Authentication**: JWT-based auth
- **AI Integration**: OpenAI GPT API
- **Deployment**: Docker + Docker Compose

## Features

### Core Flow
1. **Landing Page**: Entry point with modern UI
2. **Dashboard**: Main interface showing progress and scores
3. **Empty Dashboard**: Prompts for skill selection when no data exists
4. **Skill Selection**: Choose skills with proficiency self-assessment
5. **Context Evaluation**: AI-driven skill validation
6. **Assessment Types**: 
   - AI: Automated evaluation
   - Viva: Interview-style assessment
   - Candidate: Self-evaluation
7. **Scoring**: Real-time scoring with detailed feedback
8. **Skill Profile**: Comprehensive skill overview
9. **LLM Integration**: ChatGPT for question generation and evaluation

### Security Features
- JWT authentication
- Rate limiting
- Input validation
- SQL injection prevention
- CORS protection

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 15+
- OpenAI API key

### Development Setup

1. **Clone and install dependencies**:
```bash
npm install
cd client && npm install
cd ../server && npm install
```

2. **Environment setup**:
```bash
cp server/.env.example server/.env
# Edit server/.env with your configuration
```

3. **Database setup**:
```bash
cd server
node scripts/init-db.js
```

4. **Start development servers**:
```bash
npm run dev
```

### Production Deployment

1. **Using Docker Compose**:
```bash
# Update environment variables in docker-compose.yml
docker-compose up -d
```

2. **Manual deployment**:
```bash
# Build client
cd client && npm run build

# Start server
cd ../server && npm start
```

## API Documentation

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Skills Management
- `GET /api/skills` - Get all available skills
- `POST /api/skills/select` - Select user skills
- `GET /api/skills/user/:userId` - Get user's selected skills
- `PUT /api/skills/assignment/:skillId` - Update skill assignment

### Assessments
- `POST /api/assessments/create` - Create new assessment
- `PUT /api/assessments/:id/submit` - Submit assessment answers
- `GET /api/assessments/user/:userId` - Get user assessments
- `GET /api/assessments/score/:userId` - Get assessment scores

### LLM Integration
- `POST /api/llm/generate-questions` - Generate assessment questions
- `POST /api/llm/evaluate-answer` - Evaluate user answers
- `POST /api/llm/chat` - Chat with AI assistant

## Database Schema

### Users
- id, email, password, role, created_at

### Skills
- id, name, category, description, created_at

### User Skills
- id, user_id, skill_id, proficiency_level, assigned_correctly, created_at

### Assessments
- id, user_id, skill_id, type, score, questions, answers, completed, created_at

## Configuration

### Environment Variables
```env
PORT=5000
JWT_SECRET=your_jwt_secret_key_here
DB_HOST=localhost
DB_PORT=5432
DB_NAME=skill_assessment
DB_USER=postgres
DB_PASSWORD=your_password
OPENAI_API_KEY=your_openai_api_key_here
NODE_ENV=development
```

## Monitoring & Health Checks

- Health endpoint: `GET /health`
- Rate limiting: 100 requests per 15 minutes
- Database connection pooling
- Error logging and handling

## Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## License

MIT License - see LICENSE file for details