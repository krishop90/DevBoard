import React from "react";
import "./App.css";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import AuthCallback from "./pages/AuthCallback";
import RepoDetailPage from "./pages/RepoDetailPage";
import SearchPage from "./pages/SearchPage";
import PublicProfilePage from "./pages/PublicProfilePage";

function App() {
  const location = useLocation();

  const hideNavbar = ["/", "/login"].includes(location.pathname);

  return (
    <div className="min-h-screen bg-[#0f172a] text-white">
      {!hideNavbar && <Navbar />}

      <main className={!hideNavbar ? "pt-20" : ""}>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route path="/repo/:owner/:repoName" element={<RepoDetailPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/profile/:username" element={<PublicProfilePage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
