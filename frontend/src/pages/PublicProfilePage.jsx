import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

const PublicProfilePage = () => {
  const { username } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("devboard_token");
      if (!token) return navigate("/login");

      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(
          `http://localhost:5000/api/users/${username}/profile`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setData(res.data);
      } catch (err) {
        console.error("Fetch profile error", err);
        setError("Failed to load profile.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [username, navigate]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-indigo-300 text-xl animate-pulse">
        Loading profile...
      </div>
    );
  if (error)
    return (
      <p className="text-red-400 text-center mt-10 font-medium">{error}</p>
    );
  if (!data) return <div>User data not found.</div>;

  const chartData = [
    { name: "Stars", value: data.stats.totalStars },
    { name: "Repos", value: data.stats.totalRepos },
    { name: "Followers", value: data.stats.followers },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f172a] to-[#1e1b4b] text-white px-4 md:px-10 py-24">
      <div className="max-w-5xl mx-auto">
        <Link
          to="/search"
          className="flex items-center text-indigo-300 hover:text-indigo-200 mb-6"
        >
          <ArrowLeftIcon className="h-5 w-5 mr-2" /> Back to Search
        </Link>

        {/* Profile Header */}
        <div className="flex flex-col md:flex-row items-center gap-8 bg-white/5 border border-white/10 p-6 rounded-2xl shadow-lg backdrop-blur-sm">
          <img
            src={data.profile.avatar_url}
            alt={data.profile.login}
            className="w-28 h-28 rounded-full border-2 border-indigo-400/60 shadow-md"
          />
          <div>
            <h2 className="text-2xl font-bold text-indigo-300">
              {data.profile.name || data.profile.login}
            </h2>
            <p className="text-gray-400">@{data.profile.login}</p>
            <p className="mt-2 text-gray-300">
              {data.profile.bio || "No bio available"}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-10">
          <h3 className="text-xl font-semibold mb-4 text-indigo-300">
            GitHub Stats
          </h3>
          <div className="grid md:grid-cols-2 gap-6 bg-white/5 p-6 rounded-2xl border border-white/10">
            <div>
              <p>Total Repositories: {data.stats.totalRepos}</p>
              <p>Total Stars: {data.stats.totalStars}</p>
              <p>Commits (Last 90d): {data.stats.totalCommitsLast90d}</p>
              <p>Followers: {data.stats.followers}</p>
              <p>Following: {data.stats.following}</p>
            </div>

            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="name" stroke="#aaa" />
                  <YAxis stroke="#aaa" />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="value" fill="#6366f1" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Repos */}
        <div className="mt-12">
          <h3 className="text-xl font-semibold mb-4 text-indigo-300">
            Top Repositories
          </h3>
          <ul className="grid md:grid-cols-2 gap-6">
            {data.repos.map((repo) => (
              <li
                key={repo.id}
                className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-indigo-500/10 hover:scale-[1.02] transition-all duration-200"
              >
                <Link
                  to={`/repo/${repo.owner}/${repo.name}`}
                  className="font-semibold text-indigo-300 hover:text-indigo-200"
                >
                  {repo.name}
                </Link>
                <p className="text-gray-400 text-sm mt-1">
                  ⭐ {repo.stars} stars
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PublicProfilePage;
