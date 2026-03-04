import React from 'react';

interface OrderBlockDetectorProps {
  data?: any;
}

export default function OrderBlockDetector({ data }: OrderBlockDetectorProps) {
  return (
    <div className="qt-card p-6">
      <h3 className="text-xl font-semibold text-qt-accent mb-4">
        OrderBlockDetector
      </h3>
      <div className="text-gray-300">
        OrderBlockDetector component implementation
        Phase 7 - Task: build_order_block_detector
      </div>
    </div>
  );
}