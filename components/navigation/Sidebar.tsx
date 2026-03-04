import React, { useState } from 'react';
import Link from 'next/link';

interface Module {
  id: string;
  name: string;
  lessons: Lesson[];
}

interface Lesson {
  id: string;
  title: string;
  completed: boolean;
}

const courseModules: Module[] = [
  {
    id: '00',
    name: 'Course Foundation',
    lessons: [
      { id: '00-01', title: 'Why Most Traders Fail', completed: false }
    ]
  },
  {
    id: '01', 
    name: 'Market Fundamentals',
    lessons: [
      { id: '01-01', title: 'What Moves Prices', completed: false },
      { id: '01-02', title: 'Market Participants', completed: false },
      { id: '01-03', title: 'Market Structure & Sessions', completed: false },
      { id: '01-04', title: 'Business of Trading', completed: false }
    ]
  }
  // More modules will be added in later phases
];

export default function Sidebar() {
  const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set(['01']));
  
  const toggleModule = (moduleId: string) => {
    const newExpanded = new Set(expandedModules);
    if (newExpanded.has(moduleId)) {
      newExpanded.delete(moduleId);
    } else {
      newExpanded.add(moduleId);
    }
    setExpandedModules(newExpanded);
  };
  
  return (
    <div className="w-80 bg-gray-900 border-r border-gray-700 h-screen overflow-y-auto">
      <div className="p-6 border-b border-gray-700">
        <h1 className="text-xl font-bold text-qt-accent">QT Trading Foundations</h1>
        <p className="text-sm text-gray-400 mt-1">Interactive Course Platform</p>
      </div>
      
      <nav className="p-4">
        {courseModules.map((module) => (
          <div key={module.id} className="mb-4">
            <button
              onClick={() => toggleModule(module.id)}
              className="flex items-center justify-between w-full p-3 text-left rounded-md hover:bg-gray-800 transition-colors"
            >
              <span className="font-medium text-white">{module.name}</span>
              <span className={`transition-transform ${expandedModules.has(module.id) ? 'rotate-90' : ''}`}>
                →
              </span>
            </button>
            
            {expandedModules.has(module.id) && (
              <div className="ml-4 mt-2 space-y-1">
                {module.lessons.map((lesson) => (
                  <Link
                    key={lesson.id}
                    href={`/lessons/${lesson.id}`}
                    className="flex items-center p-2 text-sm rounded hover:bg-gray-800 transition-colors"
                  >
                    <div className={`w-2 h-2 rounded-full mr-3 ${lesson.completed ? 'bg-qt-success' : 'bg-gray-600'}`} />
                    <span className="text-gray-300 hover:text-white">{lesson.title}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
}