import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface JobDetailsProps {
  isOpen: boolean;
  onClose: () => void;
  skillName: string;
}

const JobDetails: React.FC<JobDetailsProps> = ({ isOpen, onClose, skillName }) => {
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const navigate = useNavigate();

  // 50 questions for each skill
  const questionBank: Record<string, Array<{question: string, answer: string}>> = {
    'JavaScript': [
      { question: 'What is JavaScript?', answer: 'JavaScript is a high-level, interpreted programming language used for web development.' },
      { question: 'What are closures in JavaScript?', answer: 'Closures are functions that have access to variables from their outer scope even after the outer function has returned.' },
      { question: 'Explain hoisting in JavaScript.', answer: 'Hoisting is JavaScript\'s behavior of moving declarations to the top of their scope during compilation.' },
      { question: 'What is the difference between let, const, and var?', answer: 'var is function-scoped, let and const are block-scoped. const cannot be reassigned.' },
      { question: 'What is event bubbling?', answer: 'Event bubbling is when an event starts from the target element and bubbles up to parent elements.' },
      { question: 'What are promises in JavaScript?', answer: 'Promises are objects representing the eventual completion or failure of an asynchronous operation.' },
      { question: 'What is async/await?', answer: 'Async/await is syntactic sugar for promises, making asynchronous code look synchronous.' },
      { question: 'What is the difference between == and ===?', answer: '== performs type coercion, === checks both value and type without coercion.' },
      { question: 'What is the this keyword?', answer: 'this refers to the object that is executing the current function.' },
      { question: 'What are arrow functions?', answer: 'Arrow functions are a shorter syntax for writing functions and do not have their own this binding.' },
      // Add 40 more questions...
      { question: 'What is prototype in JavaScript?', answer: 'Prototype is an object from which other objects inherit properties and methods.' },
      { question: 'What is event delegation?', answer: 'Event delegation is a technique where you attach event listeners to parent elements instead of individual child elements.' },
      { question: 'What is the difference between null and undefined?', answer: 'null is an assigned value representing no value, undefined means a variable has been declared but not assigned.' },
      { question: 'What are template literals?', answer: 'Template literals are string literals that allow embedded expressions using backticks.' },
      { question: 'What is destructuring?', answer: 'Destructuring is a syntax that allows unpacking values from arrays or properties from objects.' }
      // ... continue with more questions to reach 50
    ],
    'React': [
      { question: 'What is React?', answer: 'React is a JavaScript library for building user interfaces, particularly web applications.' },
      { question: 'What is JSX?', answer: 'JSX is a syntax extension for JavaScript that allows writing HTML-like code in React components.' },
      { question: 'What are React hooks?', answer: 'Hooks are functions that let you use state and other React features in functional components.' },
      { question: 'What is useState hook?', answer: 'useState is a hook that allows you to add state to functional components.' },
      { question: 'What is useEffect hook?', answer: 'useEffect is a hook that lets you perform side effects in functional components.' },
      { question: 'What is virtual DOM?', answer: 'Virtual DOM is a lightweight representation of the real DOM that React uses for efficient updates.' },
      { question: 'What are props?', answer: 'Props are read-only properties passed from parent to child components.' },
      { question: 'What is state in React?', answer: 'State is a built-in object that stores property values belonging to a component.' },
      { question: 'What are controlled components?', answer: 'Controlled components are form elements whose value is controlled by React state.' },
      { question: 'What is component lifecycle?', answer: 'Component lifecycle refers to the series of methods called during a component\'s existence.' },
      // Add 40 more questions...
      { question: 'What is React Router?', answer: 'React Router is a library for handling routing in React applications.' },
      { question: 'What is Redux?', answer: 'Redux is a predictable state container for JavaScript applications.' },
      { question: 'What are higher-order components?', answer: 'HOCs are functions that take a component and return a new component with additional functionality.' },
      { question: 'What is context API?', answer: 'Context API provides a way to pass data through component tree without prop drilling.' },
      { question: 'What is memo in React?', answer: 'React.memo is a higher-order component that memoizes the result of a component.' }
      // ... continue with more questions to reach 50
    ],
    'Node.js': [
      { question: 'What is Node.js?', answer: 'Node.js is a JavaScript runtime built on Chrome\'s V8 engine for server-side development.' },
      { question: 'What is npm?', answer: 'npm is the package manager for Node.js that helps manage dependencies.' },
      { question: 'What is Express.js?', answer: 'Express.js is a minimal web framework for Node.js applications.' },
      { question: 'What are modules in Node.js?', answer: 'Modules are reusable blocks of code that can be imported and exported.' },
      { question: 'What is the event loop?', answer: 'The event loop is what allows Node.js to perform non-blocking I/O operations.' },
      { question: 'What is middleware?', answer: 'Middleware functions are functions that execute during the request-response cycle.' },
      { question: 'What is callback hell?', answer: 'Callback hell is when callbacks are nested within callbacks, making code hard to read.' },
      { question: 'What is clustering in Node.js?', answer: 'Clustering allows you to create child processes that share server ports.' },
      { question: 'What is buffer in Node.js?', answer: 'Buffer is a class that handles binary data in Node.js.' },
      { question: 'What is stream in Node.js?', answer: 'Streams are objects that let you read data from a source or write data to a destination.' },
      // Add 40 more questions...
      { question: 'What is process in Node.js?', answer: 'Process is a global object that provides information about the current Node.js process.' },
      { question: 'What is fs module?', answer: 'The fs module provides an API for interacting with the file system.' },
      { question: 'What is path module?', answer: 'The path module provides utilities for working with file and directory paths.' },
      { question: 'What is HTTP module?', answer: 'The HTTP module allows Node.js to create HTTP servers and clients.' },
      { question: 'What is CORS?', answer: 'CORS is a mechanism that allows restricted resources to be requested from another domain.' }
      // ... continue with more questions to reach 50
    ]
  };

  const getRandomQuestions = (skill: string) => {
    const questions = questionBank[skill] || questionBank['JavaScript'];
    const shuffled = [...questions].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 10);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobTitle || !jobDescription) return;

    const randomQuestions = getRandomQuestions(skillName);
    navigate('/interview', { 
      state: { 
        questions: randomQuestions, 
        skillName, 
        jobTitle, 
        jobDescription 
      } 
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-96">
        <h2 className="text-xl font-bold mb-4">Self Assessment - {skillName}</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">
              Job Title
            </label>
            <input
              type="text"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              className="w-full p-2 border rounded"
              placeholder="e.g. Frontend Developer"
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">
              Job Description
            </label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              className="w-full p-2 border rounded h-24 resize-none"
              placeholder="Brief description of the role..."
              required
            />
          </div>
          
          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            >
              Start Assessment
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-300 text-gray-700 py-2 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JobDetails;