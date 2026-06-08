import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import { JobsProvider } from "./context/JobsContext";
import { useState } from "react";
import "./styles/App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <JobsProvider>
      <BrowserRouter basename="/career-track">
        <main className="app">
          <button
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>

          {menuOpen && (
    <div
      className="overlay"
      onClick={() => setMenuOpen(false)}
    />
  )}

          <Sidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

          <section className="content">
            <Routes>
  <Route path="/" element={<Navigate to="/applications" replace />} />
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/applications" element={<Applications />} />
  <Route path="/analytics" element={<Analytics />} />
  <Route path="/settings" element={<Settings />} />
</Routes>
          </section>
        </main>
      </BrowserRouter>
    </JobsProvider>
  );
}

export default App;