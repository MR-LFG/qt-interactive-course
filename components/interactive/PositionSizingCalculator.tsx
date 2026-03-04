import React from 'react';

interface PositionSizingCalculatorProps {
  data?: any;
}

export default function PositionSizingCalculator({ data }: PositionSizingCalculatorProps) {
  return (
    <div className="qt-card p-6">
      <h3 className="text-xl font-semibold text-qt-accent mb-4">
        PositionSizingCalculator
      </h3>
      <div className="text-gray-300">
        PositionSizingCalculator component implementation
        Phase 14 - Task: create_position_sizing_calculator
      </div>
    </div>
  );
}