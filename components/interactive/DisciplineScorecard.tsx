import React from 'react';

interface DisciplineScorecardProps {
  data?: any;
}

export default function DisciplineScorecard({ data }: DisciplineScorecardProps) {
  return (
    <div className="qt-card p-6">
      <h3 className="text-xl font-semibold text-qt-accent mb-4">
        DisciplineScorecard
      </h3>
      <div className="text-gray-300">
        DisciplineScorecard component implementation
        Phase 15 - Task: build_discipline_scorecard
      </div>
    </div>
  );
}