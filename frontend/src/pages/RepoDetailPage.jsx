import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

const RepoDetailPage = () => {
  const { owner, repoName } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("devboard_token");
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        setLoading(true);
        const res = await axios.get(
          `http://localhost:5000/api/repos/${owner}/${repoName}/details`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        if (res.status === 202 || (res.data && res.data.msg)) {
          setError(
            res.data.msg ||
              "GitHub is compiling stats. Please try again in a moment."
          );
          setData(null);
        } else if (res.data && res.data.commitActivity) {
          const chartData = res.data.commitActivity.map((week) => ({
            week: new Date(week.week * 1000).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            }),
            commits: week.total,
          }));
          setData({ ...res.data, chartData });
          setError(null);
        } else {
          setError("Unexpected data received from the server.");
          setData(null);
        }
      } catch (err) {
        console.error("Error fetching repo details", err);
        if (err.response?.status === 401) navigate("/login");
        setError(err.response?.data?.msg || "Could not fetch repository data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [owner, repoName, navigate]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-indigo-300 text-xl animate-pulse">
        Loading repository details...
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f172a] to-[#1e1b4b] text-white px-4 md:px-10 py-24">
      <div className="max-w-5xl mx-auto">
        <Link
          to="/dashboard"
          className="flex items-center text-indigo-300 hover:text-indigo-200 mb-6"
        >
          <ArrowLeftIcon className="h-5 w-5 mr-2" /> Back to Dashboard
        </Link>

        <h2 className="text-3xl font-bold text-indigo-300 mb-6">
          {owner} / {repoName}
        </h2>

        {error && (
          <div className="bg-red-500/10 border border-red-500/40 text-red-300 rounded-xl p-4 mb-6">
            <p>{error}</p>
          </div>
        )}

        {data ? (
          <>
            <div className="grid md:grid-cols-2 gap-6 bg-white/5 border border-white/10 rounded-2xl p-6 mb-10">
              <p>
                <strong>Open PRs:</strong> {data.openPRs}
              </p>
              <p>
                <strong>Merged PRs:</strong> {data.mergedPRs}
              </p>
              <p>
                <strong>Watchers:</strong> {data.watchers}
              </p>
              <p>
                <strong>Forks:</strong> {data.forks}
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-4 text-indigo-300">
                Commit Activity (Last 52 Weeks)
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data.chartData}>
                  <XAxis dataKey="week" stroke="#aaa" />
                  <YAxis stroke="#aaa" />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="commits"
                    stroke="#6366f1"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </>
        ) : (
          !error && (
            <div className="text-gray-400 mt-10 text-center">
              No data found for this repository.
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default RepoDetailPage;
