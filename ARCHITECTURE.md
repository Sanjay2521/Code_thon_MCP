# Architecture Documentation

## System Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Client  │    │  Express Server │    │   PostgreSQL    │
│                 │    │                 │    │                 │
│ - Components    │◄──►│ - REST APIs     │◄──►│ - User Data     │
│ - State Mgmt    │    │ - Auth Middleware│    │ - Skills        │
│ - Routing       │    │ - Rate Limiting │    │ - Assessments   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │
                                ▼
                       ┌─────────────────┐
                       │   OpenAI API    │
                       │                 │
                       │ - Question Gen  │
                       │ - Answer Eval   │
                       │ - Chat Support  │
                       └─────────────────┘
```

## Application Flow

### 1. User Journey
```
Landing Page
    │
    ▼
Authentication (Login/Register)
    │
    ▼
Dashboard Check
    │
    ├─ Has Skills? ──► Dashboard with Data
    │
    └─ No Skills? ──► Empty Dashboard
                          │
                          ▼
                      Skill Selection
                          │
                          ▼
                    Context Evaluation
                          │
                          ▼
                   Skill Assignment Check
                          │
                          ▼
                    Assessment Branching
                    ┌─────┼─────┐
                    │     │     │
                   AI   Viva  Candidate
                    │     │     │
                    └─────┼─────┘
                          │
                          ▼
                    Scoring & Results
                          │
                          ▼
                     Skill Profile
```

### 2. Component Architecture

#### Frontend (React)
```
App
├── Context (AppProvider)
├── Pages
│   ├── LandingPage
│   └── Dashboard
└── Components
    ├── EmptyDashboard
    ├── SkillSelection
    ├── AssessmentFlow
    ├── SkillProfile
    ├── Login
    └── Register
```

#### Backend (Express)
```
Server
├── Routes
│   ├── auth.js
│   ├── skills.js
│   ├── assessments.js
│   └── llm.js
├── Middleware
│   └── auth.js
├── Config
│   └── database.js
└── Scripts
    └── init-db.js
```

## Data Flow

### 1. Authentication Flow
```
Client Request → JWT Middleware → Route Handler → Database → Response
```

### 2. Assessment Flow
```
Skill Selection → LLM Question Generation → User Answers → 
LLM Evaluation → Score Calculation → Database Storage → Profile Update
```

### 3. State Management
```
React Context → useReducer → Local State → API Calls → 
Server Response → State Update → UI Re-render
```

## Security Architecture

### 1. Authentication
- JWT tokens with expiration
- Password hashing with bcrypt
- Protected routes middleware

### 2. API Security
- Rate limiting (100 req/15min)
- CORS configuration
- Input validation
- SQL injection prevention

### 3. Data Protection
- Environment variables for secrets
- Database connection pooling
- Error handling without data exposure

## Scalability Considerations

### 1. Database
- Connection pooling
- Indexed queries
- JSONB for flexible data storage

### 2. API Design
- RESTful endpoints
- Stateless architecture
- Caching strategies

### 3. Frontend
- Component-based architecture
- Code splitting potential
- State management optimization

## Deployment Architecture

### Development
```
Local Machine
├── React Dev Server (3000)
├── Express Server (5000)
└── PostgreSQL (5432)
```

### Production
```
Docker Container
├── Built React App (served by Express)
├── Express Server (5000)
└── PostgreSQL Container (5432)
```

## Integration Points

### 1. OpenAI API
- Question generation based on skill and difficulty
- Answer evaluation with scoring
- Chat functionality for assistance

### 2. Database Integration
- User management
- Skill tracking
- Assessment storage
- Score calculation

### 3. Frontend-Backend Communication
- REST API calls
- JWT authentication
- Error handling
- Loading states

## Performance Optimizations

### 1. Frontend
- React.memo for component optimization
- useCallback for function memoization
- Lazy loading for routes

### 2. Backend
- Database query optimization
- Response caching
- Connection pooling

### 3. Database
- Proper indexing
- Query optimization
- Connection management

## Monitoring & Logging

### 1. Health Checks
- Database connectivity
- API responsiveness
- Service availability

### 2. Error Handling
- Centralized error management
- User-friendly error messages
- Server-side logging

### 3. Performance Metrics
- Response times
- Database query performance
- User engagement tracking