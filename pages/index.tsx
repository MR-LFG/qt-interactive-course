import React from 'react';
import Link from 'next/link';
import Sidebar from '@/components/navigation/Sidebar';

export default function HomePage() {
  return (
    <div className="flex min-h-screen bg-qt-background">
      <Sidebar />
      
      <main className="flex-1 p-8">
        <div className="max-w-4xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-qt-accent mb-4">
              QT Trading Foundations
            </h1>
            <p className="text-xl text-gray-300 mb-6">
              Interactive Course Platform - Transform from emotional decision-maker to systematic executor
            </p>
            <div className="flex items-center space-x-6">
              <div className="qt-card p-4">
                <div className="text-2xl font-bold text-qt-success">85+</div>
                <div className="text-sm text-gray-400">Total Lessons</div>
              </div>
              <div className="qt-card p-4">
                <div className="text-2xl font-bold text-qt-success">8</div>
                <div className="text-sm text-gray-400">Main Modules</div>
              </div>
              <div className="qt-card p-4">
                <div className="text-2xl font-bold text-qt-success">60+</div>
                <div className="text-sm text-gray-400">Hours of Content</div>
              </div>
            </div>
          </div>

          {/* Course Overview */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="qt-card p-6">
              <h3 className="text-xl font-semibold text-qt-accent mb-4">🎯 Core Philosophy</h3>
              <p className="text-gray-300 mb-4">
                Most traders don't fail because of bad strategy. They fail because of bad process.
              </p>
              <ul className="text-gray-300 space-y-2">
                <li>• Markets = probabilistic auction system</li>
                <li>• Technical tools = interpretation lenses</li> 
                <li>• Remove emotion, create process</li>
                <li>• Execute consistently</li>
              </ul>
            </div>

            <div className="qt-card p-6">
              <h3 className="text-xl font-semibold text-qt-accent mb-4">🚀 Interactive Features</h3>
              <ul className="text-gray-300 space-y-2">
                <li>• Live chart analysis tools</li>
                <li>• Interactive technical indicators</li>
                <li>• Market structure visualizers</li>
                <li>• Risk management calculators</li>
                <li>• Progress tracking system</li>
                <li>• QT Journal integration</li>
              </ul>
            </div>
          </div>

          {/* Module Overview */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-6">Course Modules</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { id: '00', name: 'Course Foundation', lessons: 1, color: 'qt-accent' },
                { id: '01', name: 'Market Fundamentals', lessons: 4, color: 'qt-secondary' },
                { id: '02', name: 'Technical Analysis', lessons: 77, color: 'qt-primary' },
                { id: '03', name: 'Fundamental Analysis', lessons: 3, color: 'qt-warning' },
                { id: '04', name: 'Risk Management', lessons: 5, color: 'qt-success' },
                { id: '05', name: 'Trading Psychology', lessons: 4, color: 'qt-error' },
                { id: '06', name: 'Trading Plan', lessons: 4, color: 'qt-accent' },
                { id: '07', name: 'Live Transition', lessons: 3, color: 'qt-secondary' }
              ].map((module) => (
                <Link
                  key={module.id}
                  href={`/modules/${module.id}`}
                  className="qt-card p-4 hover:border-qt-accent transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-white">{module.name}</h4>
                    <span className="text-xs bg-qt-primary px-2 py-1 rounded">
                      {module.lessons} lessons
                    </span>
                  </div>
                  <p className="text-sm text-gray-400">
                    Module {module.id}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Getting Started */}
          <div className="qt-card p-6">
            <h3 className="text-xl font-semibold text-qt-accent mb-4">🎓 Getting Started</h3>
            <p className="text-gray-300 mb-4">
              Ready to transform your trading approach? Start with the Course Foundation to understand 
              the Quantum methodology, then progress through each module systematically.
            </p>
            <div className="flex space-x-4">
              <Link 
                href="/lessons/00-01"
                className="qt-button"
              >
                Start Course
              </Link>
              <Link 
                href="/modules"
                className="bg-gray-700 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-md transition-colors"
              >
                Browse Modules
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}