'use client';

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-20 flex items-center justify-center overflow-hidden"
    >
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50 -z-10"></div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse -z-10"></div>
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse -z-10" style={{ animationDelay: '2s' }}></div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-slide-in-left">
            <div className="inline-block mb-6 px-4 py-2 bg-purple-100 rounded-full">
              <span className="text-purple-700 text-sm font-semibold">Welcome to Creative Studio</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Transform Your <span className="gradient-text">Vision</span> Into Reality
            </h1>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              We're a team of talented designers and developers creating stunning digital experiences that drive results. Your success is our mission.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-xl transition-all hover:scale-105 duration-300"
              >
                Get Started
              </button>
              <button
                onClick={() => scrollToSection('portfolio')}
                className="border-2 border-purple-600 text-purple-600 px-8 py-4 rounded-lg font-semibold hover:bg-purple-50 transition-colors"
              >
                View Our Work
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-gray-200">
              <div>
                <div className="text-3xl font-bold text-purple-600">150+</div>
                <p className="text-gray-600 text-sm mt-1">Projects Completed</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600">80+</div>
                <p className="text-gray-600 text-sm mt-1">Happy Clients</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600">12</div>
                <p className="text-gray-600 text-sm mt-1">Team Members</p>
              </div>
            </div>
          </div>

          {/* Right Image/Illustration */}
          <div className="animate-slide-in-right hidden md:block">
            <div className="relative w-full h-96">
              {/* Placeholder Illustration */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-400 rounded-3xl transform rotate-3 opacity-10"></div>
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-400 to-purple-400 rounded-3xl transform -rotate-3 opacity-10"></div>
              
              <div className="relative h-full w-full bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-2xl overflow-hidden">
                {/* SVG Illustration */}
                <svg className="w-full h-full p-8" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="200" height="200" fill="url(#grad)" />
                  <defs>
                    <linearGradient id="grad" x1="0" y1="0" x2="200" y2="200">
                      <stop offset="0%" stopColor="#c084fc" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                  
                  {/* Design elements */}
                  <circle cx="100" cy="60" r="30" fill="white" opacity="0.2" />
                  <rect x="60" y="110" width="80" height="60" rx="8" fill="white" opacity="0.1" />
                  <circle cx="50" cy="140" r="15" fill="white" opacity="0.15" />
                  <circle cx="150" cy="150" r="20" fill="white" opacity="0.1" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
