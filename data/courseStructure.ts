export interface CourseModule {
  id: string;
  name: string;
  description: string;
  lessons: Lesson[];
  submodules?: CourseModule[];
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  duration: string;
  type: 'theory' | 'practical' | 'interactive';
}

export const courseStructure: CourseModule[] = [
  {
    id: '00',
    name: 'Course Foundation',
    description: 'Set expectations and frame the Quantum approach',
    lessons: [
      {
        id: '00-01',
        title: 'Why Most Traders Fail (And How We Are Different)',
        description: 'The probability game vs. prediction trap',
        completed: false,
        duration: '30 min',
        type: 'theory'
      }
    ]
  },
  {
    id: '01',
    name: 'Market Fundamentals',
    description: 'Understand what actually moves prices',
    lessons: [
      {
        id: '01-01',
        title: 'What Really Moves Prices',
        description: 'Supply and demand mechanics',
        completed: false,
        duration: '45 min',
        type: 'theory'
      },
      {
        id: '01-02',
        title: 'Market Participants and Their Games',
        description: 'Institutional vs retail behavior',
        completed: false,
        duration: '45 min',
        type: 'interactive'
      },
      {
        id: '01-03',
        title: 'Market Structure and Sessions',
        description: 'Trading sessions and volume patterns',
        completed: false,
        duration: '45 min',
        type: 'practical'
      },
      {
        id: '01-04',
        title: 'The Business of Trading',
        description: 'Probability assessment framework',
        completed: false,
        duration: '45 min',
        type: 'theory'
      }
    ]
  },
  {
    id: '02',
    name: 'Technical Analysis',
    description: 'Complete institutional-grade technical analysis',
    lessons: [],
    submodules: [
      {
        id: '2A',
        name: 'Foundation',
        description: 'Charts, support/resistance, trends',
        lessons: [
          {
            id: '2A-01',
            title: 'Reading Charts Like a Pro',
            description: 'Professional chart analysis',
            completed: false,
            duration: '60 min',
            type: 'interactive'
          }
          // More lessons will be added programmatically
        ]
      }
      // More submodules will be added
    ]
  }
  // More modules will be added programmatically
];