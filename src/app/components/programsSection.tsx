// components/ProgramsSection.tsx
'use client';

import React, { useState } from 'react';
import { GraduationCap, School, Users, BookOpen, Clock, Award, CheckCircle, ArrowRight, Sparkles, Target, Calendar } from 'lucide-react';

const programs = [
  {
    id: 1,
    title: 'School Integrated Program',
    subtitle: 'Perfect Balance of School & Competitive Exams',
    icon: School,
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    description: 'Specially designed for students who want to excel in both school academics and JEE/NEET preparation simultaneously.',
    features: [
      'Flexible class timings',
      'School syllabus coverage',
      'Weekend test series',
      'Doubt clearing sessions',
      'Regular parent updates',
      'Study material included'
    ],
    duration: '2 Years',
    eligibility: 'Class 11th & 12th',
    highlight: 'Most Popular',
    image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&h=400&fit=crop'
  },
  {
    id: 2,
    title: 'Distance Learning Program',
    subtitle: 'Study Anytime, Anywhere',
    icon: BookOpen,
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    description: 'Complete online program with recorded lectures, live doubt sessions, and comprehensive study material for self-paced learning.',
    features: [
      'Pre-recorded HD lectures',
      'Live doubt sessions',
      '24/7 content access',
      'Digital study material',
      'Mobile app access',
      'Offline video download'
    ],
    duration: '1-2 Years',
    eligibility: 'Class 11th, 12th & Droppers',
    highlight: 'Flexible',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop'
  },
  {
    id: 3,
    title: 'Classroom Program',
    subtitle: 'Traditional Learning Excellence',
    icon: Users,
    color: 'from-orange-500 to-orange-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    description: 'Intensive classroom coaching with experienced faculty, peer learning environment, and daily practice sessions.',
    features: [
      'Daily live classes',
      'Small batch sizes',
      'Personal mentorship',
      'Daily practice tests',
      'Competitive environment',
      'Library access'
    ],
    duration: '2 Years',
    eligibility: 'Class 11th & 12th',
    highlight: 'Best Results',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=400&fit=crop'
  },
  {
    id: 4,
    title: 'Crash Course Program',
    subtitle: 'Fast-Track Preparation',
    icon: Target,
    color: 'from-green-500 to-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    description: 'Intensive short-term program focusing on important topics, revision, and exam strategies for last-minute preparation.',
    features: [
      'Quick revision modules',
      'Important topics focus',
      'Exam strategies',
      'Formula sheets',
      'Previous year analysis',
      'Mock test series'
    ],
    duration: '3-6 Months',
    eligibility: 'Class 12th & Droppers',
    highlight: 'Quick Prep',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&h=400&fit=crop'
  }
];

export default function ProgramsSection() {
  const [selectedProgram, setSelectedProgram] = useState(programs[0]);

  return (
    <section className=" bg-gradient-to-b from-orange-50 to-white relative overflow-hidden">
      
      {/* Background Decoration */}
      <div className="absolute top-20 right-10 opacity-5">
        <GraduationCap className="w-64 h-64 text-orange-500" />
      </div>
      <div className="absolute bottom-20 left-10 opacity-5">
        <BookOpen className="w-64 h-64 text-purple-500" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="bg-orange-100 text-orange-600 px-5 py-2 rounded-full text-sm font-bold flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              OUR PROGRAMS
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choose Your <span className="text-orange-500">Learning Path</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We offer specialized programs tailored to every student's needs and learning style
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {programs.map((program) => {
            const Icon = program.icon;
            return (
              <div
                key={program.id}
                onClick={() => setSelectedProgram(program)}
                className={`cursor-pointer transition-all duration-300 rounded-2xl p-6 border-2 ${
                  selectedProgram.id === program.id
                    ? `${program.borderColor} ${program.bgColor} shadow-xl scale-105`
                    : 'border-gray-200 bg-white hover:shadow-lg hover:scale-102'
                }`}
              >
                {/* Highlight Badge */}
                {program.highlight && (
                  <div className="mb-4">
                    <span className={`bg-gradient-to-r ${program.color} text-white px-3 py-1 rounded-full text-xs font-bold`}>
                      {program.highlight}
                    </span>
                  </div>
                )}

                {/* Icon */}
                <div className={`bg-gradient-to-br ${program.color} w-14 h-14 rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {program.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {program.subtitle}
                </p>

                {/* Quick Info */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Clock className="w-4 h-4 text-orange-500" />
                    <span>{program.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <Award className="w-4 h-4 text-orange-500" />
                    <span>{program.eligibility}</span>
                  </div>
                </div>

                {/* View Details Button */}
                <button className="mt-4 w-full text-center py-2 text-sm font-semibold text-orange-600 hover:text-orange-700 flex items-center justify-center gap-1">
                  View Details
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Detailed View of Selected Program */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
          <div className="grid md:grid-cols-2 gap-0">
            
            {/* Left - Image */}
            <div className="relative h-64 md:h-auto">
              <img
                src={selectedProgram.image}
                alt={selectedProgram.title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${selectedProgram.color} opacity-20`}></div>
              
              {/* Overlay Badge */}
              <div className="absolute top-6 left-6">
                <div className={`bg-gradient-to-br ${selectedProgram.color} px-4 py-2 rounded-xl shadow-lg`}>
                  <p className="text-white font-bold">{selectedProgram.highlight}</p>
                </div>
              </div>
            </div>

            {/* Right - Details */}
            <div className="p-8 md:p-12">
              <div className={`bg-gradient-to-br ${selectedProgram.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6`}>
                {React.createElement(selectedProgram.icon, { className: 'w-8 h-8 text-white' })}
              </div>

              <h3 className="text-3xl font-bold text-gray-900 mb-2">
                {selectedProgram.title}
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                {selectedProgram.description}
              </p>

              {/* Program Info */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className={`${selectedProgram.bgColor} p-4 rounded-xl`}>
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-5 h-5 text-gray-700" />
                    <p className="text-sm font-semibold text-gray-700">Duration</p>
                  </div>
                  <p className="text-lg font-bold text-gray-900">{selectedProgram.duration}</p>
                </div>
                <div className={`${selectedProgram.bgColor} p-4 rounded-xl`}>
                  <div className="flex items-center gap-2 mb-1">
                    <Award className="w-5 h-5 text-gray-700" />
                    <p className="text-sm font-semibold text-gray-700">Eligibility</p>
                  </div>
                  <p className="text-lg font-bold text-gray-900">{selectedProgram.eligibility}</p>
                </div>
              </div>

              {/* Features List */}
              <div className="mb-8">
                <h4 className="text-lg font-bold text-gray-900 mb-4">Program Features</h4>
                <div className="grid grid-cols-1 gap-3">
                  {selectedProgram.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button className={`bg-gradient-to-r ${selectedProgram.color} text-white px-8 py-4 rounded-xl font-bold hover:shadow-lg transition flex items-center justify-center gap-2 group`}>
                  Enroll Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-bold hover:border-gray-400 hover:bg-gray-50 transition">
                  Download Brochure
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Info Section */}
        <div className="mt-16 bg-gradient-to-br from-orange-500 to-purple-600 rounded-3xl p-8 md:p-12 text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Not Sure Which Program is Right for You?
          </h3>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Talk to our expert counselors who will help you choose the best program based on your goals and current preparation level.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-orange-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition shadow-lg flex items-center justify-center gap-2">
              <Calendar className="w-5 h-5" />
              Book Free Counseling
            </button>
            <button className="border-2 border-white text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition">
              Call: 1800-XXX-XXXX
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}