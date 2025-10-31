import React from 'react';
import { FaGithub, FaChartLine, FaCodeBranch, FaClock, FaGlobe } from 'react-icons/fa';

const LoginPage = () => {
  const GITHUB_AUTH_URL = 'http://localhost:5000/api/auth/github';

  return (
    <div className="bg-gradient-to-br from-gray-900 via-indigo-950 to-gray-900 text-white scroll-smooth min-h-screen w-full overflow-x-hidden no-scrollbar">
      
      <section className="relative flex flex-col items-center justify-center min-h-screen text-center px-6 md:px-12">
        <div className="absolute inset-0">
          <div className="absolute w-[600px] h-[600px] bg-indigo-500/30 rounded-full blur-3xl top-[-100px] left-[-100px] animate-pulse"></div>
          <div className="absolute w-[500px] h-[500px] bg-blue-400/30 rounded-full blur-3xl bottom-[-150px] right-[-150px] animate-pulse"></div>
        </div>

        <h1 className="text-6xl md:text-7xl font-extrabold mb-6 z-10">
          Welcome to <span className="text-indigo-400 drop-shadow-lg">DevBoard</span>
        </h1>
        <p className="text-lg md:text-2xl text-gray-300 max-w-2xl mb-10 z-10">
          Your personal <span className="text-indigo-300">GitHub Year Wrapped</span>.  
          Track your coding journey, visualize contributions, and unlock insights that help you grow.
        </p>
        
        <button
            onClick={() =>
                document.getElementById('get-started').scrollIntoView({ behavior: 'smooth' })
            }
            className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold px-8 py-4 rounded-full shadow-lg transition-transform transform hover:scale-105 z-10"
            >
                Explore Features ↓
        </button>
      </section>

      <section id="features" className="py-24 px-6 md:px-16 bg-gradient-to-b from-transparent via-indigo-950/30 to-gray-900 text-center">
        <h2 className="text-4xl font-bold mb-12">Features that make DevBoard special</h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto justify-center">
          {[
            {
              icon: <FaChartLine className="w-10 h-10 text-indigo-400 mb-4" />,
              title: 'Detailed Insights',
              desc: 'Visualize your commits, pull requests, and issues in beautiful charts and graphs.'
            },
            {
              icon: <FaCodeBranch className="w-10 h-10 text-indigo-400 mb-4" />,
              title: 'Contribution Tracking',
              desc: 'See your growth over time and identify your most productive months.'
            },
            {
              icon: <FaClock className="w-10 h-10 text-indigo-400 mb-4" />,
              title: 'Time Analytics',
              desc: 'Understand when you code the most and how your workflow evolves throughout the year.'
            },
          ].map((f, i) => (
            <div
                key={i}
                className="flex flex-col items-center justify-center text-center
                            backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl 
                            p-10 shadow-xl hover:shadow-indigo-400/20 
                            transition-all duration-300 hover:-translate-y-2"
                >
                <div className="flex items-center justify-center mb-4">
                    {f.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
                <p className="text-gray-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 px-6 md:px-16 flex flex-col items-center bg-gradient-to-br from-gray-900 via-indigo-950 to-gray-900 text-center">
        <h2 className="text-4xl font-bold mb-8">See your GitHub life visualized</h2>
        <p className="text-gray-400 max-w-2xl mb-12">
          DevBoard turns your GitHub data into beautiful insights — from contribution calendars to repo stats and trends.
        </p>
      </section>

      {/* ===== Call To Action (Login) ===== */}
      <section
        id="get-started"
        className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-t from-gray-900 via-indigo-950 to-gray-900"
      >
        <h2 className="text-5xl font-bold mb-6">Get Started with DevBoard</h2>
        <p className="text-gray-400 text-lg mb-12 max-w-xl">
          Connect your GitHub account and let DevBoard do the rest — discover how much you’ve achieved this year.
        </p>

        <a
          href={GITHUB_AUTH_URL}
          className="flex items-center justify-center gap-3 bg-white text-gray-900 font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-indigo-400/40 transform transition-all hover:scale-105 focus:ring-4 focus:ring-indigo-500/50"
        >
          <FaGithub className="w-7 h-7" />
          Login with GitHub
        </a>

        <p className="text-xs text-gray-500 mt-8 max-w-sm">
          We use your GitHub data securely for analytics only.  
          Your code and private repositories remain private.
        </p>
      </section>

      {/* ===== Footer ===== */}
      <footer className="py-6 text-center text-gray-500 text-sm border-t border-white/10">
        © {new Date().getFullYear()} DevBoard. Built with ❤️ for developers by Krish.
      </footer>
    </div>
  );
};

export default LoginPage;