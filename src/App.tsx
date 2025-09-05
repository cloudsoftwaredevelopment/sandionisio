import React, { useState } from 'react';
import { Search, FileText, LogIn, Building2, Scale } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Background Image */}
      <div 
        className="relative h-screen bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/public/sandionisio.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        {/* Navigation */}
        <nav className="relative z-10 flex justify-between items-center p-6">
          <div className="flex items-center space-x-2">
            <Building2 className="w-8 h-8 text-white" />
            <div className="flex flex-col">
              <span className="text-xl font-bold text-white leading-tight">San Dionisio</span>
              <span className="text-sm text-blue-200 leading-tight">Document System</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button className="text-white hover:text-blue-200 transition-colors">
              Ordinances
            </button>
            <button className="text-white hover:text-blue-200 transition-colors">
              Resolutions
            </button>
            <button className="text-white hover:text-blue-200 transition-colors">
              Reports
            </button>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <div className="mb-6">
            <Scale className="w-16 h-16 text-blue-300 mx-auto mb-4" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            San Dionisio Sanguniang Panlalawigan
            <span className="block text-blue-300 text-3xl md:text-4xl mt-2">Document Management System</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-4xl">
            Secure digital repository for ordinances, resolutions, committee reports, and official documents 
            of the 5th District, Iloilo Province. Streamlining governance through efficient document management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 shadow-lg">
              Access Documents
            </button>
            <button className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all backdrop-blur-sm border border-white border-opacity-30">
              User Guide
            </button>
          </div>
        </div>

        {/* Footer with Login Button */}
        <footer className="absolute bottom-0 left-0 right-0 z-10 p-6">
          <div className="flex justify-between items-center">
            <div className="text-white text-sm opacity-75">
              © 2024 San Dionisio Sanguniang Panlalawigan, 5th District, Iloilo Province
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-all flex items-center space-x-2 shadow-lg">
              <LogIn className="w-4 h-4" />
              <span>Official Login</span>
            </button>
          </div>
        </footer>
      </div>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">
            Efficient Government Document Management
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <Search className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Quick Document Search</h3>
              <p className="text-gray-600">
                Instantly locate ordinances, resolutions, and reports with advanced search and filtering by category, date, and keywords.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                <FileText className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Digital Archive</h3>
              <p className="text-gray-600">
                Comprehensive digital archive of all legislative documents, committee reports, and official proceedings with proper categorization.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <Scale className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Secure & Compliant</h3>
              <p className="text-gray-600">
                Government-grade security with role-based access controls, audit trails, and compliance with data privacy regulations.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default App;