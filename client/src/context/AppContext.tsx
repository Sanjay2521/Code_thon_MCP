import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AppState, User, Skill, UserSkill, Assessment } from '../types';

type AppAction =
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'SET_SKILLS'; payload: Skill[] }
  | { type: 'SET_USER_SKILLS'; payload: UserSkill[] }
  | { type: 'SET_CURRENT_ASSESSMENT'; payload: Assessment | null }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null };

const initialState: AppState = {
  user: null,
  skills: [],
  userSkills: [],
  currentAssessment: null,
  loading: false,
  error: null,
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_SKILLS':
      return { ...state, skills: action.payload };
    case 'SET_USER_SKILLS':
      return { ...state, userSkills: action.payload };
    case 'SET_CURRENT_ASSESSMENT':
      return { ...state, currentAssessment: action.payload };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    default:
      return state;
  }
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};