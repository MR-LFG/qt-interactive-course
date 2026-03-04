import React from 'react';
import { useRouter } from 'next/router';
import Sidebar from '@/components/navigation/Sidebar';
import Breadcrumb from '@/components/navigation/Breadcrumb';

// Sample lesson content - would be loaded from actual course content
const getLessonContent = (lessonId: string) => {
  const lessons: Record<string, any> = {
    '00-01': {
      title: 'Why Most Traders Fail (And How We\'re Different)',
      module: 'Course Foundation',
      duration: '30 min',
      content: `
# Why Most Traders Fail (And How We're Different)

## The Brutal Truth About Trading

95% of traders lose money. This isn't a statistic to scare you – it's a reality check that most trading education ignores. The question isn't whether this statistic is accurate (it is), but WHY it exists and what we can do about it.

## The Prediction Trap

Most traders fail because they're playing the wrong game entirely. They think trading is about predicting the future, when it's actually about **systematically profiting from uncertainty**.

### What Most Traders Do:
- Try to predict market direction
- Look for "sure thing" setups
- Chase patterns without understanding context
- Make emotional decisions based on fear and greed
- Focus on being "right" rather than being profitable

### What Professional Traders Do:
- Assess probabilities, not certainties
- Execute systematic processes
- Understand market structure and participant behavior
- Manage risk as the primary concern
- Focus on consistent execution over prediction

## The Quantum Difference

At Quantum Traders, we don't teach you to predict the market. We teach you to **systematically profit from uncertainty** through:

1. **Process-Driven Decision Making**
2. **Probability Assessment Frameworks** 
3. **Risk-First Methodology**
4. **Mechanical Execution Systems**

## Your Journey Starts Here

This course will transform how you think about markets. You'll learn to see them as they really are: complex auction systems driven by participant behavior, not mystical entities that can be predicted.

Ready to make the shift from gambler to systematic trader?`,
      interactive_elements: [
        {
          type: 'quiz',
          question: 'What percentage of traders lose money?',
          options: ['75%', '85%', '95%', '99%'],
          correct: 2,
          explanation: '95% of traders lose money due to lack of systematic approach and process-driven decision making.'
        }
      ]
    },
    '01-01': {
      title: 'What Really Moves Prices',
      module: 'Market Fundamentals',
      duration: '45 min',
      content: `
# What Really Moves Prices

## Beyond Supply and Demand

While everyone talks about "supply and demand," most traders have a superficial understanding of what this actually means in modern markets.

## The Market Auction Process

Every market is an auction. Understanding this core concept is fundamental to everything else you'll learn:

### Key Auction Principles:
1. **Price Discovery** - Markets constantly search for fair value
2. **Participant Interaction** - Different players have different objectives
3. **Information Processing** - News and data affect participant behavior
4. **Liquidity Provision** - Someone must be willing to trade

## Interactive Chart Analysis

*[Interactive candlestick chart would be embedded here showing real auction behavior]*

### Exercise: Identify Auction Behavior
Use the chart above to identify:
- Where buyers became aggressive
- Where sellers took control
- How volume confirms price movement
- Signs of institutional participation`,
      interactive_elements: [
        {
          type: 'chart',
          component: 'CandlestickChart',
          props: {
            data: 'sample_auction_data',
            showVolume: true,
            highlightAuction: true
          }
        }
      ]
    }
  };

  return lessons[lessonId] || null;
};

export default function LessonPage() {
  const router = useRouter();
  const { id } = router.query;
  const lesson = getLessonContent(id as string);

  if (!lesson) {
    return (
      <div className="flex min-h-screen bg-qt-background">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="text-white">Lesson not found</div>
        </main>
      </div>
    );
  }

  const breadcrumbItems = [
    { label: lesson.module, href: '/modules' },
    { label: lesson.title, href: '#' }
  ];

  return (
    <div className="flex min-h-screen bg-qt-background">
      <Sidebar />
      
      <main className="flex-1 p-8">
        <div className="max-w-4xl">
          <Breadcrumb items={breadcrumbItems} />
          
          {/* Lesson Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-3xl font-bold text-qt-accent">{lesson.title}</h1>
              <div className="text-sm text-gray-400">{lesson.duration}</div>
            </div>
            <div className="text-gray-400 mb-4">{lesson.module}</div>
          </div>

          {/* Lesson Content */}
          <div className="qt-card p-8 mb-6">
            <div className="prose prose-invert max-w-none">
              <div 
                className="text-gray-300 leading-relaxed"
                dangerouslySetInnerHTML={{ 
                  __html: lesson.content.replace(/\n/g, '<br />').replace(/#{1,3}\s(.+)/g, '<h3 class="text-xl font-semibold text-qt-accent mt-6 mb-3">$1</h3>') 
                }}
              />
            </div>
          </div>

          {/* Interactive Elements */}
          {lesson.interactive_elements && lesson.interactive_elements.map((element: any, index: number) => (
            <div key={index} className="qt-card p-6 mb-6">
              {element.type === 'quiz' && (
                <div>
                  <h4 className="text-lg font-semibold text-qt-accent mb-4">Knowledge Check</h4>
                  <div className="text-white mb-4">{element.question}</div>
                  <div className="space-y-2">
                    {element.options.map((option: string, optionIndex: number) => (
                      <button
                        key={optionIndex}
                        className="block w-full text-left p-3 bg-gray-700 hover:bg-gray-600 rounded transition-colors"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              {element.type === 'chart' && (
                <div>
                  <h4 className="text-lg font-semibold text-qt-accent mb-4">Interactive Analysis</h4>
                  <div className="bg-gray-800 p-4 rounded">
                    <div className="text-gray-300">
                      Interactive chart component would be rendered here
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Navigation */}
          <div className="flex justify-between items-center mt-8">
            <button className="bg-gray-700 hover:bg-gray-600 text-white font-medium py-2 px-6 rounded-md transition-colors">
              ← Previous Lesson
            </button>
            
            <button className="qt-button">
              Mark Complete & Continue →
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}