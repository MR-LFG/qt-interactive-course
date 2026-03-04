import React from 'react';

interface EarningsCalendarProps {
  data?: any;
}

export default function EarningsCalendar({ data }: EarningsCalendarProps) {
  return (
    <div className="qt-card p-6">
      <h3 className="text-xl font-semibold text-qt-accent mb-4">
        EarningsCalendar
      </h3>
      <div className="text-gray-300">
        EarningsCalendar component implementation
        Phase 13 - Task: create_earnings_calendar
      </div>
    </div>
  );
}