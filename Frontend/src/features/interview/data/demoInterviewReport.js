const demoInterviewReport = {
  _id: '6b2aabc9f06ae0d2d839d750',
  matchScore: 88,
  technicalQuestions: [
    {
      question: 'How do you handle state management and async operations in React applications, particularly using Redux Toolkit?',
      intention: 'Assess your experience with modern React state management and asynchronous data fetching patterns used to build complex UI applications.',
      answer: 'Explain that Redux Toolkit simplifies state management with createSlice and createAsyncThunk. Describe how slices group reducers and actions, and how createAsyncThunk tracks pending, fulfilled, and rejected promise states. Give an example such as fetching user data or search results. Mention normalized state, keeping derived data out of the store, and avoiding global state for local UI concerns.'
    },
    {
      question: 'Can you explain how you design REST APIs in Express.js and optimize their performance, such as the 30% response time improvement you mentioned?',
      intention: 'Evaluate your backend architecture skills, API design standards, and practical experience with performance tuning.',
      answer: 'Describe structuring Express routes with modular controllers and middleware. Discuss indexing key MongoDB fields, caching, lean queries, avoiding inefficient populate calls, and response compression. Include error handling, input validation, and rate limiting. Frame the 30% improvement around the concrete changes you measured.'
    },
    {
      question: 'How would you write automated tests for a MERN stack application, covering both API endpoints and React components?',
      intention: 'Identify your familiarity with automated testing since it is required for this role.',
      answer: 'Explain unit and integration testing. For React, describe using React Testing Library to check behavior and user interactions. For Express, describe Jest with Supertest for API integration tests. Mention mocking external services and databases, and be clear about the testing approaches you have used directly.'
    }
  ],
  behavioralQuestions: [
    {
      question: 'Tell me about a time when you had to balance building feature-rich web applications with technical constraints like API response times or rendering performance.',
      intention: 'Understand how you approach performance optimization, trade-offs, and user experience priorities.',
      answer: 'Use the STAR method: describe the situation and task, explain how you measured performance with tools such as Lighthouse or Chrome DevTools, and walk through the changes you made. Close with a measurable result and its effect on users. Keep the story focused on your decisions and contribution.'
    },
    {
      question: 'How do you collaborate with cross-functional team members such as product managers, designers, and fellow engineers during feature development?',
      intention: 'Assess your communication, teamwork, and alignment with cross-functional workflows.',
      answer: 'Describe your process from refining requirements through delivery. Explain how you use design reviews to surface feasibility concerns, break work into clear deliverables, agree on API contracts, and communicate progress. Share how you give and respond to constructive feedback.'
    }
  ],
  skillGaps: [
    { skill: 'Automated Testing (Jest, React Testing Library, Supertest)', severity: 'medium' },
    { skill: 'System Architecture & Scalability at Scale', severity: 'low' }
  ],
  preparationPlan: [
    {
      day: 1,
      focus: 'Automated Testing Fundamentals in React & Node.js',
      tasks: [
        'Review Jest and React Testing Library fundamentals for component testing.',
        'Write integration tests for a sample Express REST API endpoint using Supertest.'
      ]
    },
    {
      day: 2,
      focus: 'API Performance Tuning & MongoDB Indexing',
      tasks: [
        'Study MongoDB indexing strategies, explain plans, and aggregation pipelines.',
        'Practice explaining the measured changes behind the 30% API speed improvement.'
      ]
    },
    {
      day: 3,
      focus: 'System Design & REST API Best Practices',
      tasks: [
        'Review REST API conventions, error handling middleware, and rate limiting.',
        'Practice designing a scalable real-time messaging schema.'
      ]
    },
    {
      day: 4,
      focus: 'Behavioral & Scenario-Based Questions',
      tasks: [
        'Prepare STAR stories for collaboration, trade-offs, and tight deadlines.',
        'Practice explaining technical ideas clearly and concisely.'
      ]
    },
    {
      day: 5,
      focus: 'Mock Interview & Resume Alignment',
      tasks: [
        'Record a mock interview covering technical topics and project deep-dives.',
        'Prepare concise explanations of your key projects and contributions.'
      ]
    }
  ]
}

export default demoInterviewReport
