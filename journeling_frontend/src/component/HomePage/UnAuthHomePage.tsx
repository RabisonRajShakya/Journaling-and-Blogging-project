import { NavLink } from "react-router-dom";

function UnAuthHomePage() {
  return (
    <div className="min-h-screen  overflow-hidden relative mt-10">
      {/* Animated Background Elements */}
      {/* <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-yellow-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-6000"></div>
      </div> */}

      {/* Floating Geometric Shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-4 h-4 bg-blue-500 rounded-full opacity-30 animate-float"></div>
        <div className="absolute top-32 right-20 w-6 h-6 bg-purple-500 rotate-45 opacity-40 animate-float animation-delay-1000"></div>
        <div className="absolute bottom-40 left-16 w-3 h-3 bg-yellow-500 rounded-full opacity-50 animate-float animation-delay-2000"></div>
        <div className="absolute bottom-20 right-32 w-5 h-5 bg-pink-500 rotate-12 opacity-30 animate-float animation-delay-3000"></div>
      </div>

      {/* Main Content */}
      <div className="relative flex flex-col items-center justify-center min-h-screen w-full px-4">
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto">
          {/* Enhanced Journal Icon with Animation */}
          <div className="mb-8 relative group">
            <div className="relative inline-block">
              {/* Glowing Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-3xl blur-2xl opacity-25 group-hover:opacity-40 transition-opacity duration-300 animate-pulse"></div>
              
              {/* Main Icon Container */}
              <div className="relative w-32 h-32 bg-gradient-to-br from-white via-blue-50 to-indigo-50 rounded-3xl shadow-2xl border border-gray-200 flex items-center justify-center transform group-hover:scale-105 transition-all duration-300 backdrop-blur-sm mt-24">
                <span className="text-6xl animate-bounce">📓</span>
                
                {/* Ring Animation */}
                <div className="absolute inset-0 rounded-3xl border-2 border-blue-400 opacity-0 group-hover:opacity-60 animate-ping"></div>
              </div>
            </div>
            
            {/* Floating Micro Elements */}
            <div className="absolute -top-2 -right-2 w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-ping"></div>
            <div className="absolute -bottom-1 -left-3 w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
            <div className="absolute top-6 -left-4 w-1.5 h-1.5 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full animate-bounce"></div>
          </div>

          {/* Main Heading with Enhanced Typography */}
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight text-center leading-tight">
            Welcome to{' '}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent relative">
              Journeling
              {/* Subtle underline animation */}
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </span>
          </h1>

          {/* Enhanced Description with Beautiful Typography */}
          <div className="mb-6 space-y-1">
            <p className="text-gray-600 mb-4 text-base sm:text-lg text-center max-w-xl leading-relaxed mx-auto">
              Capture your{' '}
              <span className="font-semibold text-purple-600 relative group/word">
                thoughts
                <div className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-purple-600 rounded-full opacity-0 group-hover/word:opacity-100 transition-opacity duration-200"></div>
              </span>
              ,{' '}
              reflect on your{' '}
              <span className="font-semibold text-blue-600 relative group/word">
                emotions
                <div className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-blue-600 rounded-full opacity-0 group-hover/word:opacity-100 transition-opacity duration-200"></div>
              </span>
              ,{' '}
              and shape your{' '}
              <span className="font-semibold text-yellow-500 relative group/word">
                ideas
                <div className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-yellow-500 rounded-full opacity-0 group-hover/word:opacity-100 transition-opacity duration-200"></div>
              </span>
              .
            </p>
          </div>

          {/* Enhanced Tagline with Beautiful Card Design */}
          <div className="relative mb-8 group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-100 via-purple-100 to-indigo-100 rounded-2xl blur-sm opacity-50 group-hover:opacity-70 transition-opacity duration-300"></div>
            <p className="relative text-lg italic text-gray-500 mb-8 text-center font-medium py-4 px-8 bg-white bg-opacity-60 backdrop-blur-sm rounded-2xl border border-white border-opacity-80 shadow-lg group-hover:shadow-xl transition-all duration-300">
              "Your daily companion for mindful reflection and growth."
            </p>
          </div>

          {/* Enhanced Action Buttons with Premium Design */}
          <div className="flex justify-center space-x-4 flex-wrap">
            <NavLink
              to="/login"
              className="group relative overflow-hidden px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 shadow-md transition duration-200 transform hover:-translate-y-0.5 hover:shadow-xl"
            >
              {/* Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-all duration-700"></div>
              
              {/* Icon */}
              <div className="relative flex items-center gap-2">
                <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                </svg>
                Login
              </div>
            </NavLink>
            
            <NavLink
              to="/signup"
              className="group relative overflow-hidden px-6 py-2 bg-yellow-400 text-gray-900 rounded-lg font-semibold hover:bg-yellow-300 shadow-md transition duration-200 transform hover:-translate-y-0.5 hover:shadow-xl"
            >
              {/* Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-all duration-700"></div>
              
              {/* Icon */}
              <div className="relative flex items-center gap-2">
                <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
                Sign Up
              </div>
            </NavLink>
          </div>
        </div>

        {/* Feature Preview Cards */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto mb-4">
          <div className="bg-white bg-opacity-60 backdrop-blur-sm rounded-2xl p-6 border border-white border-opacity-80 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl mx-auto mb-3 flex items-center justify-center">
              <span className="text-2xl">💭</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Capture Thoughts</h3>
            <p className="text-sm text-gray-600">Express your inner voice freely</p>
          </div>

          <div className="bg-white bg-opacity-60 backdrop-blur-sm rounded-2xl p-6 border border-white border-opacity-80 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl mx-auto mb-3 flex items-center justify-center">
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Track Progress</h3>
            <p className="text-sm text-gray-600">Monitor your personal growth</p>
          </div>

          <div className="bg-white bg-opacity-60 backdrop-blur-sm rounded-2xl p-6 border border-white border-opacity-80 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl mx-auto mb-3 flex items-center justify-center">
              <span className="text-2xl">🌱</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Mindful Growth</h3>
            <p className="text-sm text-gray-600">Develop self-awareness daily</p>
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-3000 {
          animation-delay: 3s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .animation-delay-6000 {
          animation-delay: 6s;
        }
      `}</style>
    </div>
  );
}

export default UnAuthHomePage;