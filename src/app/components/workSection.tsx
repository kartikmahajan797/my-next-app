// components/HowItWorks.tsx
'use client';

import React from 'react';
import { UserPlus, ClipboardList, Brain, TrendingUp, ArrowRight, CheckCircle } from 'lucide-react';

const steps = [
  {
    number: 1,
    icon: UserPlus,
    title: 'Sign Up',
    description: 'Create your free account in just 30 seconds. No credit card required.',
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
    features: ['Quick registration', 'Email verification', 'Profile setup']
  },
  {
    number: 2,
    icon: ClipboardList,
    title: 'Take Test',
    description: 'Choose from 1000+ mock tests designed by experts for JEE & NEET preparation.',
    color: 'from-orange-500 to-orange-600',
    bgColor: 'bg-orange-50',
    features: ['Real exam pattern', 'Timed practice', 'All subjects covered']
  },
  {
    number: 3,
    icon: Brain,
    title: 'Get AI Analysis',
    description: 'Our advanced AI analyzes your performance and identifies strengths & weaknesses.',
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-50',
    features: ['Detailed reports', 'Topic-wise analysis', 'Comparison with peers']
  },
  {
    number: 4,
    icon: TrendingUp,
    title: 'Improve & Excel',
    description: 'Follow personalized recommendations and track your progress to achieve top ranks.',
    color: 'from-green-500 to-green-600',
    bgColor: 'bg-green-50',
    features: ['Custom study plans', 'Progress tracking', 'Rank prediction']
  }
];

export default function workSection() {
  return (
   <section className="pt-20 pb-32 bg-gradient-to-b from-white to-orange-50">
  <div className="max-w-7xl mx-auto px-6">
    {/* Section Header */}
    <div className="text-center mb-16">
      <div className="inline-block mb-4">
        <span className="bg-orange-100 text-orange-600 px-5 py-2 rounded-full text-sm font-bold">
          SIMPLE PROCESS
        </span>
      </div>
      <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
        How It <span className="text-orange-500">Works</span>
      </h2>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto">
        Start your journey to success in just 4 simple steps
      </p>
    </div>

    {/* Steps Grid */}
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      {steps.map((step, index) => {
        const Icon = step.icon;
        return (
          <div key={step.number} className="relative group">
            {/* Connecting Arrow */}
            {index < steps.length - 1 && (
              <div className="hidden lg:block absolute top-20 -right-4 z-0">
                <ArrowRight className="w-8 h-8 text-orange-300" />
              </div>
            )}

            {/* Card */}
            <div className={`${step.bgColor} rounded-3xl p-8 h-full hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 relative z-10`}>
              <div className="absolute -top-4 -left-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg`}>
                  {step.number}
                </div>
              </div>
              <div className={`bg-gradient-to-br ${step.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <Icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{step.description}</p>
              <ul className="space-y-2">
                {step.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </div>

    {/* Visual Timeline for Mobile */}
    <div className="lg:hidden mb-16">
      <div className="flex flex-col items-center">
        {steps.map((step, index) => (
          <React.Fragment key={step.number}>
            {index > 0 && (
              <div className="flex flex-col items-center my-4">
                <div className="w-1 h-12 bg-gradient-to-b from-orange-300 to-orange-500"></div>
                <ArrowRight className="w-6 h-6 text-orange-500 rotate-90" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>

    {/* Optional Bottom CTA */}
    
  </div>
</section>

  );
}