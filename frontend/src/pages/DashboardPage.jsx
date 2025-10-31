import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { FaSync, FaStar, FaCodeBranch, FaFolderOpen, FaGithub } from 'react-icons/fa';

const API_BASE_URL = 'http://localhost:5000/api';

const DashboardPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('devboard_token');
      if (!token) {
        navigate('/login');
        return;
      }

      try {
        setLoading(true);
        const res = await axios.get(`${API_BASE_URL}/metrics/overview`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setData(res.data);
      } catch (error) {
        console.error('Error fetching data', error);
        if (error.response && error.response.status === 401) {
          localStorage.removeItem('devboard_token');
          navigate('/login');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  const handleSync = async () => {
    const token = localStorage.getItem('devboard_token');
    if (!token) return navigate('/login');

    setIsSyncing(true);
    try {
      const res = await axios.post(
        `${API_BASE_URL}/metrics/sync`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setData(res.data);
    } catch (error) {
      console.error('Error syncing data', error);
      alert('Failed to sync data. Please try again.');
    } finally {
      setIsSyncing(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-indigo-950 to-gray-900 text-white">
        <div className="animate-pulse text-xl text-gray-300">Loading your dashboard...</div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900 text-gray-300">
        No data available. Try syncing with GitHub.
      </div>
    );
  }

  const chartData = [
    { name: 'Stars', value: data.stars },
    { name: 'Forks', value: data.forks },
    { name: 'Repos', value: data.totalRepos },
  ];

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-indigo-950 to-gray-900 text-white p-8 overflow-x-hidden">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10">
        <h1 className="text-4xl font-bold mb-4 md:mb-0">
          <span className="text-indigo-400">Dashboard</span>
        </h1>
        <button
          onClick={handleSync}
          disabled={isSyncing}
          className={`flex items-center gap-3 px-6 py-3 rounded-full font-semibold transition-all
            ${isSyncing ? 'bg-gray-700 text-gray-400' : 'bg-indigo-500 hover:bg-indigo-600 text-white'}
            shadow-lg hover:shadow-indigo-400/30`}
        >
          <FaSync className={`w-5 h-5 ${isSyncing && 'animate-spin'}`} />
          {isSyncing ? 'Syncing...' : 'Sync with GitHub'}
        </button>
      </div>

      {/* ===== Overview Stats ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {[
          { label: 'Repositories', value: data.totalRepos, icon: <FaFolderOpen className="w-8 h-8 text-indigo-400" /> },
          { label: 'Stars', value: data.stars, icon: <FaStar className="w-8 h-8 text-yellow-400" /> },
          { label: 'Forks', value: data.forks, icon: <FaCodeBranch className="w-8 h-8 text-pink-400" /> },
          { label: 'Commits (Last 90d)', value: data.totalCommitsLast90d, icon: <FaGithub className="w-8 h-8 text-gray-200" /> },
        ].map((item, i) => (
          <div
            key={i}
            className="flex flex-col items-center justify-center p-8 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl
                       hover:-translate-y-2 hover:shadow-indigo-400/20 transition-all duration-300"
          >
            {item.icon}
            <h3 className="mt-4 text-2xl font-bold">{item.value}</h3>
            <p className="text-gray-400 mt-1">{item.label}</p>
          </div>
        ))}
      </div>

      {/* ===== Area Chart Section (Modern Smooth Graph) ===== */}
      <div className="bg-white/5 border border-white/10 rounded-3xl p-10 shadow-xl backdrop-blur-xl mb-16">
        <h2 className="text-2xl font-bold mb-6 text-center">GitHub Growth Overview</h2>
        <div className="w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="#aaa" tick={{ fill: '#aaa' }} />
              <YAxis stroke="#aaa" tick={{ fill: '#aaa' }} />
              <Tooltip contentStyle={{ backgroundColor: '#1f1f2e', borderRadius: '10px', color: '#fff' }} />
              <Legend />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#818cf8"
                fillOpacity={1}
                fill="url(#colorMetric)"
                strokeWidth={3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ===== Repo List Section ===== */}
      <div className="bg-white/5 border border-white/10 rounded-3xl p-10 shadow-xl backdrop-blur-xl">
        <h2 className="text-2xl font-bold mb-6 text-center">Top Repositories</h2>
        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.repos && data.repos.slice(0, 9).map(repo => (
            <Link
              to={`/repo/${repo.owner}/${repo.name}`}
              key={repo.id}
              className="block bg-gray-800/50 p-6 rounded-xl hover:bg-indigo-900/40 border border-white/10
                         transition-all duration-300 hover:-translate-y-2 hover:shadow-indigo-400/20"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-lg">{repo.name}</h3>
                <span className="text-yellow-400">{repo.stars} ⭐</span>
              </div>
              <p className="text-gray-400 text-sm truncate">{repo.description || 'No description'}</p>
            </Link>
          ))}
        </ul>
      </div>

      <footer className="mt-16 text-center text-gray-500 text-sm border-t border-white/10 pt-6">
        © {new Date().getFullYear()} DevBoard. Built with ❤️ for developers by Krish.
      </footer>
    </div>
  );
};

export default DashboardPage;
