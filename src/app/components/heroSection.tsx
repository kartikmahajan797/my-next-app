"use client";

import React from 'react';
import { ArrowRight, Atom, Send, Microscope, Book } from 'lucide-react';

export default function HeroSection() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 via-purple-400 to-pink-300 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-20 left-10 opacity-20">
        <Atom className="w-24 h-24 text-yellow-300 animate-spin" style={{ animationDuration: '20s' }} />
      </div>
      <div className="absolute bottom-40 right-20 opacity-20">
        <Microscope className="w-32 h-32 text-white" />
      </div>
      <div className="absolute top-1/3 right-1/4 opacity-10">
        <Book className="w-40 h-40 text-white" />
      </div>

      {/* Dotted Paths */}
      <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }}>
        <path
          d="M 100 200 Q 400 100 700 300 T 1200 400"
          stroke="white"
          strokeWidth="3"
          fill="none"
          strokeDasharray="10 15"
          opacity="0.3"
        />
        <path
          d="M 200 100 Q 600 250 900 150 T 1300 300"
          stroke="yellow"
          strokeWidth="2"
          fill="none"
          strokeDasharray="8 12"
          opacity="0.3"
        />
      </svg>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            
            
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight drop-shadow-lg">
              Advanced AI-Powered<br />
              Test Series for<br />
              JEE & NEET
            </h1>
            
            <p className="text-2xl text-white font-semibold drop-shadow-md">
              Prep Smarter. Solve Faster. Rank Higher.
            </p>

            <div className="pt-4">
              <button className="bg-orange-600 text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-orange-700 transition shadow-2xl flex items-center gap-3 hover:scale-105 transform">
                Join for FREE
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Right Content - Student Image with Decorative Elements */}
          <div className="relative">
            {/* Main Student Image */}
            <div className="relative z-20">
              <img 
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&h=700&fit=crop&crop=faces" 
                alt="Happy student with backpack and books" 
                className="rounded-3xl shadow-2xl w-full max-w-md mx-auto"
              />
            </div>

            {/* Floating Icon - Top Right (Atom) */}
            <div className="absolute -top-8 -right-4 bg-yellow-400 p-5 rounded-2xl shadow-2xl z-30 animate-bounce">
              <Atom className="w-12 h-12 text-white" />
            </div>

            {/* Floating Icon - Bottom Left (Book) */}
            <div className="absolute bottom-32 -left-8 bg-white p-4 rounded-2xl shadow-2xl z-30 hover:scale-110 transition transform">
              <Book className="w-10 h-10 text-orange-500" />
            </div>

            {/* Floating Icon - Top Left (Send/Paper Plane) */}
            <div className="absolute top-20 -left-6 bg-pink-400 p-4 rounded-full shadow-2xl z-30 animate-pulse">
              <Send className="w-8 h-8 text-white" />
            </div>

            {/* Floating Icon - Bottom Right (Microscope) */}
            <div className="absolute bottom-10 -right-8 bg-purple-500 p-5 rounded-2xl shadow-2xl z-30">
              <Microscope className="w-10 h-10 text-white" />
            </div>

            {/* Curved Dotted Path connecting icons */}
            <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 5 }}>
              <path
                d="M 50 100 Q 200 50 350 150 T 450 300"
                stroke="white"
                strokeWidth="3"
                fill="none"
                strokeDasharray="8 12"
                opacity="0.5"
              />
            </svg>

            {/* Background glow effect */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white rounded-full opacity-10 blur-3xl z-0"></div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button className="absolute left-8 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-30 hover:bg-opacity-50 p-4 rounded-full backdrop-blur-sm transition z-20">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button className="absolute right-8 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-30 hover:bg-opacity-50 p-4 rounded-full backdrop-blur-sm transition z-20">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}