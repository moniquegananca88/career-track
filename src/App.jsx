import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import { JobsProvider } from "./context/JobsContext";
import "./styles/App.css";

function App() {
  return (
    <JobsProvider>
      <BrowserRouter>
        <main className="app">
          <Sidebar />

          <section className="content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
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