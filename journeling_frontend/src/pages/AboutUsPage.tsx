// import React from 'react'

function AboutUsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>
        </div>
        
        <div className="relative px-6 py-20 max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl mb-6 border border-white border-opacity-20">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-8">
            About{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-300 to-purple-300 bg-clip-text text-transparent">
              Journeling
            </span>
          </h1>
          
          <p className="text-xl text-blue-100 leading-relaxed mb-12 max-w-4xl mx-auto">
            Journeling is your personal space to capture your thoughts, emotions, and daily reflections. 
            We believe that journaling is more than writing—it's a journey of self-discovery, mindfulness, 
            and personal growth.
          </p>
          
          {/* Floating Stats */}
          <div className="flex justify-center items-center gap-8 text-white">
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-300">∞</div>
              <div className="text-sm text-blue-200">Possibilities</div>
            </div>
            <div className="w-px h-12 bg-blue-400 opacity-50"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-300">24/7</div>
              <div className="text-sm text-blue-200">Always Here</div>
            </div>
            <div className="w-px h-12 bg-blue-400 opacity-50"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-300">100%</div>
              <div className="text-sm text-blue-200">Private</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="AboutUsPage px-6 py-16 max-w-6xl mx-auto">
        {/* Mission & Vision Cards */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Mission Card */}
          <div className="group bg-white rounded-3xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <div className="text-3xl">📖</div>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                  Our Mission
                </h2>
                <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mt-2"></div>
              </div>
            </div>
            
            <p className="text-gray-600 leading-relaxed text-lg">
              Our mission is to make journaling accessible and enjoyable for everyone. 
              Whether you're starting your first journal or continuing a lifelong habit, 
              we aim to provide the tools and inspiration you need to express yourself freely.
            </p>
            
            {/* Additional Features */}
            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                </div>
                <span className="text-gray-700">Accessible for everyone</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                </div>
                <span className="text-gray-700">Tools for self-expression</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                </div>
                <span className="text-gray-700">Inspiration & guidance</span>
              </div>
            </div>
          </div>

          {/* Why Journeling Card */}
          <div className="group bg-white rounded-3xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <div className="text-3xl">🌱</div>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 group-hover:text-green-600 transition-colors duration-300">
                  Why Journeling?
                </h2>
                <div className="w-12 h-1 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full mt-2"></div>
              </div>
            </div>
            
            <p className="text-gray-600 leading-relaxed text-lg">
              Journeling is designed to help you clear your mind, track your growth, 
              and create a safe space for self-reflection. With features like daily prompts, 
              mood tracking, and personal insights, it's more than a journal—it's your growth companion.
            </p>
            
            {/* Additional Features */}
            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                </div>
                <span className="text-gray-700">Clear your mind</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                </div>
                <span className="text-gray-700">Track personal growth</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                </div>
                <span className="text-gray-700">Safe space for reflection</span>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Makes Us Special</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Discover the features that make Journeling your perfect companion for personal growth and self-reflection
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Daily Prompts</h3>
              <p className="text-gray-600">Get inspired with thoughtful daily prompts to kickstart your journaling journey</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Mood Tracking</h3>
              <p className="text-gray-600">Monitor your emotional patterns and discover insights about your mental wellbeing</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 text-center">
              <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Personal Insights</h3>
              <p className="text-gray-600">Gain valuable insights from your entries and track your personal growth over time</p>
            </div>
          </div>
        </div>

        {/* Join Our Journey Section */}
        <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-3xl p-12 text-center border border-blue-100">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mb-6">
              <div className="text-4xl">✨</div>
            </div>
            
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Join Our Journey</h2>
            
            <p className="text-lg text-gray-600 leading-relaxed mb-8 max-w-3xl mx-auto">
              We're excited to have you as part of our community. 
              Together, let's make journaling a daily habit that brings clarity, balance, and growth.
            </p>
            
            {/* Community Stats */}
            <div className="flex justify-center items-center gap-12 mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">1000+</div>
                <div className="text-sm text-gray-500">Community Members</div>
              </div>
              <div className="w-px h-10 bg-gray-300"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">50k+</div>
                <div className="text-sm text-gray-500">Journal Entries</div>
              </div>
              <div className="w-px h-10 bg-gray-300"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-indigo-600">95%</div>
                <div className="text-sm text-gray-500">Satisfaction Rate</div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                Start Your Journey
              </button>
              <button className="bg-white hover:bg-gray-50 text-gray-700 px-8 py-3 rounded-xl font-semibold transition-all duration-300 border border-gray-200 hover:border-gray-300">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>

      <style tsx>{`
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  )
}

export default AboutUsPage