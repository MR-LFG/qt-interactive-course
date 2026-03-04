import React, { useState, useEffect } from 'react';

interface ProgressData {
  completedLessons: Set<string>;
  currentLesson: string | null;
  moduleProgress: Record<string, number>;
}

export function useProgressTracking() {
  const [progress, setProgress] = useState<ProgressData>({
    completedLessons: new Set(),
    currentLesson: null,
    moduleProgress: {}
  });
  
  useEffect(() => {
    // Load progress from localStorage
    const saved = localStorage.getItem('qt-course-progress');
    if (saved) {
      const parsed = JSON.parse(saved);
      setProgress({
        ...parsed,
        completedLessons: new Set(parsed.completedLessons)
      });
    }
  }, []);
  
  const markLessonComplete = (lessonId: string) => {
    setProgress(prev => {
      const newCompleted = new Set(prev.completedLessons);
      newCompleted.add(lessonId);
      
      const newProgress = {
        ...prev,
        completedLessons: newCompleted
      };
      
      // Save to localStorage
      localStorage.setItem('qt-course-progress', JSON.stringify({
        ...newProgress,
        completedLessons: Array.from(newCompleted)
      }));
      
      return newProgress;
    });
  };
  
  const setCurrentLesson = (lessonId: string) => {
    setProgress(prev => ({ ...prev, currentLesson: lessonId }));
  };
  
  const getModuleProgress = (moduleId: string): number => {
    return progress.moduleProgress[moduleId] || 0;
  };
  
  return {
    progress,
    markLessonComplete,
    setCurrentLesson,
    getModuleProgress
  };
}

export default function ProgressIndicator({ moduleId, totalLessons }: { moduleId: string; totalLessons: number }) {
  const { getModuleProgress } = useProgressTracking();
  const completed = getModuleProgress(moduleId);
  const percentage = (completed / totalLessons) * 100;
  
  return (
    <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
      <div
        className="bg-qt-success h-2 rounded-full transition-all duration-300"
        style={{ width: `${percentage}%` }}
      />
      <span className="text-xs text-gray-400 mt-1">
        {completed}/{totalLessons} completed
      </span>
    </div>
  );
}