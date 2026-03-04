import React from 'react';
import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
  title?: string;
}

export default function Layout({ children, title }: LayoutProps) {
  return (
    <div className="min-h-screen bg-qt-background">
      <head>
        <title>{title || 'QT Trading Foundations Course'}</title>
        <meta name="description" content="Interactive Trading Education Platform" />
      </head>
      <div className="flex">
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}