// components/VisionSection.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Lightbulb, Rocket, Globe, Sparkles, Brain, Code, Cpu, Zap, Target, BookOpen, Layers, Network } from 'lucide-react';

const visionPoints = [
  {
    icon: Brain,
    title: 'Technology Empowerment',
    description: 'Equipping every student with cutting-edge technological knowledge to thrive in the digital age.',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Lightbulb,
    title: 'Innovation Through Education',
    description: 'Fostering creativity and innovation by integrating technology with traditional learning methodologies.',
    color: 'from-orange-500 to-yellow-500'
  },
  {
    icon: Globe,
    title: 'Global Competence',
    description: 'Preparing students to compete on the world stage with skills that transcend geographical boundaries.',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Rocket,
    title: 'Future-Ready Leaders',
    description: 'Nurturing the next generation of leaders, innovators, and problem-solvers who will shape tomorrow.',
    color: 'from-green-500 to-teal-500'
  }
];

const techSkills = [
  { icon: Code, label: 'Coding & Programming', color: 'bg-blue-500' },
  { icon: Cpu, label: 'AI & Machine Learning', color: 'bg-purple-500' },
  { icon: Brain, label: 'Critical Thinking', color: 'bg-orange-500' },
  { icon: Zap, label: 'Innovation Mindset', color: 'bg-green-500' },
];

const impactAreas = [
  {
    icon: Target,
    title: 'Skill Development',
    description: 'Building future-ready skills through hands-on technology training and real-world projects.',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: BookOpen,
    title: 'Knowledge Enhancement',
    description: 'Comprehensive curriculum that merges academic excellence with practical technology applications.',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    icon: Layers,
    title: 'Innovation Culture',
    description: 'Creating an ecosystem where creativity meets technology to solve real-world challenges.',
    gradient: 'from-orange-500 to-red-500'
  },
  {
    icon: Network,
    title: 'Community Building',
    description: 'Connecting learners, mentors, and industry experts in a collaborative learning environment.',
    gradient: 'from-green-500 to-teal-500'
  }
];

export default function VisionSection() {
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % impactAreas.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-gradient-to-b from-white via-blue-50 to-purple-50 relative overflow-hidden">
      
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-40 left-1/3 w-80 h-80 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(to right, #8B5CF6 1px, transparent 1px), linear-gradient(to bottom, #8B5CF6 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Floating Tech Icons */}
      <div className="absolute top-40 right-20 opacity-10 animate-float">
        <Code className="w-32 h-32 text-blue-500" />
      </div>
      <div className="absolute bottom-40 left-20 opacity-10 animate-float-delayed">
        <Cpu className="w-40 h-40 text-purple-500" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Hero Statement */}
        <div className="text-center mb-20">
          <div className="inline-block mb-6 animate-fadeIn">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full text-sm font-bold shadow-lg flex items-center gap-2">
              <Sparkles className="w-5 h-5 animate-pulse" />
              OUR VISION
            </span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight animate-slideUp">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-orange-600 bg-clip-text text-transparent">
              Empowering Tomorrow's
            </span>
            <br />
            <span className="text-gray-900">
              Innovators Today
            </span>
          </h2>
          
          <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
            <p className="text-2xl md:text-3xl text-gray-700 font-semibold leading-relaxed">
              In an era where <span className="text-blue-600 font-bold animate-pulse-text">technology</span> is the cornerstone of progress, 
              we believe every student deserves access to world-class technological education.
            </p>
            
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
              When students are equipped with <span className="text-purple-600 font-bold">technological literacy</span> and 
              <span className="text-orange-600 font-bold"> innovative thinking</span>, they don't just adapt to change—
              <span className="text-green-600 font-bold"> they create it</span>.
            </p>

            <div className="pt-4">
              <div className="inline-flex items-center gap-3 bg-gradient-to-r from-orange-100 to-purple-100 px-8 py-4 rounded-2xl animate-bounce-slow">
                <Rocket className="w-8 h-8 text-orange-600" />
                <p className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-purple-600 bg-clip-text text-transparent">
                  Innovation Begins Here
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Vision Pillars with Staggered Animation */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {visionPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 animate-fadeInUp"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className={`bg-gradient-to-br ${point.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {point.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* The Promise Section */}
        <div className="bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 rounded-3xl overflow-hidden shadow-2xl mb-20 animate-fadeIn">
          <div className="grid md:grid-cols-2 gap-0">
            
            {/* Left - Image */}
            <div className="relative h-64 md:h-auto overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&h=600&fit=crop"
                alt="Students collaborating on technology"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/40 to-purple-600/40"></div>
              
              {/* Animated Overlay Elements */}
              <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md rounded-xl p-3 animate-float">
                <Sparkles className="w-6 h-6 text-yellow-400" />
              </div>
              <div className="absolute bottom-4 right-4 bg-white/20 backdrop-blur-md rounded-xl p-3 animate-float-delayed">
                <Rocket className="w-6 h-6 text-purple-400" />
              </div>
            </div>

            {/* Right - Content */}
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-8 h-8 text-yellow-400 animate-pulse" />
                <h3 className="text-3xl md:text-4xl font-bold text-white">
                  Our Promise
                </h3>
              </div>
              
              <div className="space-y-4 mb-8">
                <p className="text-lg text-gray-200 leading-relaxed animate-fadeIn">
                  We envision a world where <span className="text-yellow-400 font-bold">every student</span>, regardless of their background, 
                  has the opportunity to master the technologies shaping our future.
                </p>
                
                <p className="text-lg text-gray-200 leading-relaxed animate-fadeIn" style={{ animationDelay: '200ms' }}>
                  By bridging the gap between <span className="text-cyan-400 font-bold">traditional education</span> and 
                  <span className="text-purple-400 font-bold"> modern innovation</span>, we're creating a generation of 
                  thinkers, builders, and leaders who will revolutionize industries and solve global challenges.
                </p>

                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 animate-fadeIn" style={{ animationDelay: '400ms' }}>
                  <p className="text-xl text-white font-semibold italic">
                    "Technology + Education = Unstoppable Innovation"
                  </p>
                </div>
              </div>

              {/* Tech Skills Grid */}
              <div className="grid grid-cols-2 gap-3">
                {techSkills.map((skill, idx) => {
                  const Icon = skill.icon;
                  return (
                    <div 
                      key={idx} 
                      className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 animate-fadeInUp"
                      style={{ animationDelay: `${idx * 100}ms` }}
                    >
                      <div className={`${skill.color} w-10 h-10 rounded-lg flex items-center justify-center mb-2 transition-transform hover:rotate-12`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <p className="text-white text-sm font-semibold">{skill.label}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Impact Areas - Animated Cards */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-orange-500">Impact Areas</span>
            </h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Transforming education through technology-driven initiatives
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {impactAreas.map((area, index) => {
              const Icon = area.icon;
              const isActive = activeCard === index;
              return (
                <div
                  key={index}
                  className={`relative bg-white rounded-2xl p-6 border-2 transition-all duration-500 cursor-pointer ${
                    isActive 
                      ? 'border-orange-500 shadow-2xl scale-105 z-10' 
                      : 'border-gray-200 hover:border-gray-300 hover:shadow-lg'
                  }`}
                  onMouseEnter={() => setActiveCard(index)}
                >
                  {/* Active Indicator */}
                  {isActive && (
                    <div className="absolute -top-3 -right-3">
                      <div className="bg-gradient-to-r from-orange-500 to-purple-500 rounded-full p-2 animate-pulse">
                        <Sparkles className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  )}

                  <div className={`bg-gradient-to-br ${area.gradient} w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 ${
                    isActive ? 'scale-110 rotate-6' : ''
                  }`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    {area.title}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {area.description}
                  </p>

                  {/* Progress Bar Animation */}
                  {isActive && (
                    <div className="mt-4">
                      <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-orange-500 to-purple-500 rounded-full animate-progress"></div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from { 
            opacity: 0;
            transform: translateY(30px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(50px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes progress {
          from { width: 0; }
          to { width: 100%; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease-out forwards;
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
        }
        .animate-slideUp {
          animation: slideUp 1s ease-out forwards;
        }
        .animate-progress {
          animation: progress 3s ease-out;
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
        .animate-pulse-text {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </section>
  );
}