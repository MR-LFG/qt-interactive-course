import React, { useState } from 'react';
import { courseStructure } from '@/data/courseStructure';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileNavigation({ isOpen, onClose }: MobileNavProps) {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose} />
      <div className="fixed left-0 top-0 h-full w-80 bg-gray-900 shadow-xl">
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h1 className="text-xl font-bold text-qt-accent">QT Course</h1>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>
        
        <div className="h-full overflow-y-auto pb-6">
          {courseStructure.map((module) => (
            <div key={module.id} className="p-4 border-b border-gray-800">
              <h3 className="font-medium text-white mb-2">{module.name}</h3>
              {module.lessons?.map((lesson) => (
                <a
                  key={lesson.id}
                  href={`/lessons/${lesson.id}`}
                  onClick={onClose}
                  className="block p-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded"
                >
                  {lesson.title}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}