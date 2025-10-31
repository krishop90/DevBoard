import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { FaSearch } from "react-icons/fa";

const API_URL = "http://localhost:5000/api/search/users";

const SearchPage = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setResults([]);

    try {
      const token = localStorage.getItem("devboard_token");
      const res = await axios.get(`${API_URL}?q=${query}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setResults(res.data);
    } catch (err) {
      console.error("Search error", err);
      setError("Failed to fetch users.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f172a] to-[#1e1b4b] text-white px-4 md:px-10 py-24">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-indigo-300 mb-8">
          Search GitHub Users
        </h2>

        <form
          onSubmit={handleSearch}
          className="flex items-center bg-white/10 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden focus-within:ring-2 focus-within:ring-indigo-400 transition-all"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter a GitHub username..."
            className="flex-grow px-4 py-3 bg-transparent text-white placeholder-gray-400 focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-3transition-all flex items-center justify-center "
          >
            {loading ? (
              <span className="text-sm animate-pulse">Searching...</span>
            ) : (
              <FaSearch className="text-lg" />
            )}
          </button>
        </form>

        {error && (
          <p className="text-red-400 text-center mt-4 font-medium">
            {error}
          </p>
        )}

        <div className="mt-10">
          {results.length > 0 ? (
            <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((user) => (
                
                <li
                  key={user.id}
                  className="bg-white/5 border border-white/10 rounded-xl p-5 flex flex-col items-center text-center hover:bg-indigo-500/10 hover:scale-[1.02] transition-all duration-200"
                >
                  <img
                    src={user.avatar_url}
                    alt={user.login}
                    className="w-20 h-20 rounded-full mb-3 border border-indigo-400/40"
                  />
                  <Link
                    to={`/profile/${user.login}`}
                    className="font-semibold text-indigo-300 hover:text-indigo-200"
                  >
                    {user.login}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            !loading && (
              <p className="text-gray-400 text-center mt-6">
                No users found. Try another search.
              </p>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
