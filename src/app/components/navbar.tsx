'use client';

import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);

  return (
    <nav className="bg-orange-500 text-white fixed w-full top-0 left-0 shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="font-extrabold text-2xl tracking-tight">
            OFFSCHOOLS
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <a href="#schools" className="hover:text-orange-200 transition">
              Schools
            </a>
            <a href="#teachers" className="hover:text-orange-200 transition">
              Teachers
            </a>
            <a href="#students" className="hover:text-orange-200 transition">
              Students
            </a>

            {/* Resources Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsResourcesOpen(!isResourcesOpen)}
                className="flex items-center gap-1 hover:text-orange-200 transition"
              >
                Resources
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${isResourcesOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {isResourcesOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white text-gray-800 rounded-lg shadow-lg py-2 z-50 transition-all duration-200">
                  <a href="#blog" className="block px-4 py-2 hover:bg-gray-100">
                    Blog
                  </a>
                  <a href="#guides" className="block px-4 py-2 hover:bg-gray-100">
                    Guides
                  </a>
                  <a href="#support" className="block px-4 py-2 hover:bg-gray-100">
                    Support
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Right Side Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="px-5 py-2 border-2 border-white rounded-md hover:bg-white/20 transition font-medium">
              Enquire Now
            </button>
            <button className="px-5 py-2 border-2 border-white rounded-md hover:bg-white hover:text-orange-500 transition font-medium">
              Login
            </button>
            <button className="px-5 py-2 rounded-md bg-white text-orange-600 hover:bg-gray-100 transition font-semibold">
              Signup
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md hover:bg-orange-600 transition"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-orange-600">
          <div className="px-6 py-4 space-y-2">
            <a href="#schools" className="block px-4 py-2 rounded hover:bg-orange-700">Schools</a>
            <a href="#teachers" className="block px-4 py-2 rounded hover:bg-orange-700">Teachers</a>
            <a href="#students" className="block px-4 py-2 rounded hover:bg-orange-700">Students</a>

            <div>
              <button
                onClick={() => setIsResourcesOpen(!isResourcesOpen)}
                className="w-full flex items-center justify-between px-4 py-2 rounded hover:bg-orange-700"
              >
                Resources
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${isResourcesOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isResourcesOpen && (
                <div className="pl-4 mt-1 space-y-1">
                  <a href="#blog" className="block px-4 py-2 text-sm rounded hover:bg-orange-700">Blog</a>
                  <a href="#guides" className="block px-4 py-2 text-sm rounded hover:bg-orange-700">Guides</a>
                  <a href="#support" className="block px-4 py-2 text-sm rounded hover:bg-orange-700">Support</a>
                </div>
              )}
            </div>

            <div className="pt-4 space-y-2">
              <button className="w-full px-4 py-2 border-2 border-white rounded-md hover:bg-orange-700 font-medium">Enquire Now</button>
              <button className="w-full px-4 py-2 border-2 border-white rounded-md hover:bg-white hover:text-orange-500 font-medium">Login</button>
              <button className="w-full px-4 py-2 rounded-md bg-white text-orange-500 hover:bg-gray-100 font-semibold">Signup</button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
