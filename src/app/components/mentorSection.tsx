// components/MentorSection.tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Star, Award, Users, BookOpen, ChevronLeft, ChevronRight, Linkedin, Twitter, Mail } from 'lucide-react';

const mentors = [
  {
    id: 1,
    name: 'Pooja Soni',
    role: 'Personal Branding Strategist',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
    expertise: ['JEE Advanced', 'Physics', 'IIT Alumni'],
    experience: '15+ Years',
    students: '5000+',
    rating: 4.9,
    description: 'Former IIT professor specializing in conceptual physics and problem-solving techniques.',
    linkedin: '#',
    twitter: '#'
  },
  {
    id: 2,
    name: 'Shraddha Shrivastava',
    role: 'Public Speaker',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    expertise: ['NEET', 'Chemistry', 'Medical College Faculty'],
    experience: '12+ Years',
    students: '4500+',
    rating: 4.8,
    description: 'Medical college faculty with expertise in organic chemistry and NEET preparation.',
    linkedin: '#',
    twitter: '#'
  },
  {
    id: 3,
    name: 'Swetha Srinivasan',
    role: 'Personal Branding Strategist',
    image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop',
    expertise: ['JEE Main', 'Mathematics', 'Olympiad Coach'],
    experience: '10+ Years',
    students: '3800+',
    rating: 4.9,
    description: 'Mathematics wizard and olympiad coach known for innovative teaching methods.',
    linkedin: '#',
    twitter: '#'
  },
  {
    id: 4,
    name: 'Srimathy Palanivel',
    role: 'Fashion Designer',
    image: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400&h=400&fit=crop',
    expertise: ['NEET', 'Biology', 'Research Scientist'],
    experience: '14+ Years',
    students: '4200+',
    rating: 4.9,
    description: 'PhD in molecular biology with a passion for making complex concepts simple.',
    linkedin: '#',
    twitter: '#'
  },
  {
    id: 5,
    name: 'Niket Karajagi',
    role: 'Leadership Coach',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop',
    expertise: ['JEE Advanced', 'Chemistry', 'IIT Delhi'],
    experience: '18+ Years',
    students: '6000+',
    rating: 5.0,
    description: 'IIT Delhi alumnus specializing in physical and inorganic chemistry.',
    linkedin: '#',
    twitter: '#'
  },
  {
    id: 6,
    name: 'Dr. Richa Jain',
    role: 'Dentist',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop',
    expertise: ['NEET', 'Physics', 'AIIMS Faculty'],
    experience: '11+ Years',
    students: '3500+',
    rating: 4.8,
    description: 'AIIMS faculty member with expertise in medical physics and biophysics.',
    linkedin: '#',
    twitter: '#'
  },
  {
    id: 7,
    name: 'Gamaliel Das',
    role: 'Coding Coach',
    image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400&h=400&fit=crop',
    expertise: ['JEE Main', 'Mathematics', 'NIT Alumni'],
    experience: '9+ Years',
    students: '3200+',
    rating: 4.7,
    description: 'NIT alumnus focusing on calculus and coordinate geometry mastery.',
    linkedin: '#',
    twitter: '#'
  }
];

export default function MentorSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoveredMentor, setHoveredMentor] = useState<number | null>(null);

  const visibleMentors = 5;
  const canScrollLeft = currentIndex > 0;
  const canScrollRight = currentIndex < mentors.length - visibleMentors;

  const scrollLeft = () => {
    if (canScrollLeft) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const scrollRight = () => {
    if (canScrollRight) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-purple-50 via-white to-orange-50 relative overflow-hidden">
      
      {/* Background Decoration */}
      <div className="absolute top-20 right-10 opacity-5">
        <Users className="w-64 h-64 text-orange-500" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="bg-orange-100 text-orange-600 px-5 py-2 rounded-full text-sm font-bold">
              OUR MENTORS
            </span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            You Don't Need <span className="text-orange-500">Another Course</span>.<br />
            You Need a <span className="text-orange-500">Real Mentor</span>.
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn from industry experts and experienced educators who have mentored thousands of successful students
          </p>
        </div>

        {/* Mentor Carousel */}
        <div className="relative">
          
          {/* Navigation Buttons */}
          <button
            onClick={scrollLeft}
            disabled={!canScrollLeft}
            className={`absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white shadow-xl rounded-full p-4 transition-all ${
              canScrollLeft 
                ? 'hover:bg-orange-500 hover:text-white cursor-pointer' 
                : 'opacity-50 cursor-not-allowed'
            }`}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={scrollRight}
            disabled={!canScrollRight}
            className={`absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white shadow-xl rounded-full p-4 transition-all ${
              canScrollRight 
                ? 'hover:bg-orange-500 hover:text-white cursor-pointer' 
                : 'opacity-50 cursor-not-allowed'
            }`}
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Mentors Container */}
          <div className="overflow-hidden mx-12">
            <div 
              className="flex gap-6 transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * (100 / visibleMentors)}%)` }}
            >
              {mentors.map((mentor) => (
                <div
                  key={mentor.id}
                  className="flex-shrink-0"
                  style={{ width: `calc(${100 / visibleMentors}% - 20px)` }}
                  onMouseEnter={() => setHoveredMentor(mentor.id)}
                  onMouseLeave={() => setHoveredMentor(null)}
                >
                  <div className={`bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-300 h-full ${
                    hoveredMentor === mentor.id ? 'shadow-2xl scale-105' : ''
                  }`}>
                    
                    {/* Image Section */}
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={mentor.image}
                        alt={mentor.name}
                        className="w-full h-full object-cover transition-transform duration-500"
                        style={{ 
                          transform: hoveredMentor === mentor.id ? 'scale(1.1)' : 'scale(1)' 
                        }}
                      />
                      
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      
                      {/* Rating Badge */}
                      <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span className="font-bold text-sm">{mentor.rating}</span>
                      </div>

                      {/* Name on Image */}
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-white font-bold text-xl mb-1">{mentor.name}</h3>
                        <p className="text-white/90 text-sm">{mentor.role}</p>
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-5">
                      
                      {/* Expertise Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {mentor.expertise.map((skill, idx) => (
                          <span
                            key={idx}
                            className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs font-semibold"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Description */}
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {mentor.description}
                      </p>

                      {/* Stats */}
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="text-center bg-gray-50 rounded-xl p-3">
                          <div className="flex items-center justify-center gap-1 mb-1">
                            <Award className="w-4 h-4 text-orange-500" />
                            <p className="text-sm font-bold text-gray-900">{mentor.experience}</p>
                          </div>
                          <p className="text-xs text-gray-600">Experience</p>
                        </div>
                        <div className="text-center bg-gray-50 rounded-xl p-3">
                          <div className="flex items-center justify-center gap-1 mb-1">
                            <Users className="w-4 h-4 text-orange-500" />
                            <p className="text-sm font-bold text-gray-900">{mentor.students}</p>
                          </div>
                          <p className="text-xs text-gray-600">Students</p>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        <button className="flex-1 bg-orange-500 text-white py-2 rounded-lg font-semibold hover:bg-orange-600 transition text-sm">
                          View Profile
                        </button>
                        <button className="bg-gray-100 text-gray-700 p-2 rounded-lg hover:bg-gray-200 transition">
                          <Linkedin className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Progress Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: mentors.length - visibleMentors + 1 }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === currentIndex 
                    ? 'w-8 bg-orange-500' 
                    : 'w-2 bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 bg-gradient-to-r from-orange-500 to-purple-600 rounded-3xl p-12 text-center shadow-2xl">
          <BookOpen className="w-16 h-16 text-white mx-auto mb-6" />
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Want to Learn from These Experts?
          </h3>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Get personalized mentorship, doubt clearing sessions, and guidance from industry veterans
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-orange-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition shadow-lg">
              Book a Free Session
            </button>
            <button className="border-2 border-white text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition">
              View All Mentors
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}