import { useEffect, useState } from "react";
import { jobs } from "./data/jobs";
import "./App.css";

function App() {
  const [applications, setApplications] = useState(() => {
    const savedJobs = localStorage.getItem("careerTrackJobs");
    return savedJobs ? JSON.parse(savedJobs) : jobs;
  });

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");

  useEffect(() => {
    localStorage.setItem("careerTrackJobs", JSON.stringify(applications));
  }, [applications]);

  const addApplication = () => {
    if (!company || !role) return;

    const newApplication = {
      id: Date.now(),
      company,
      role,
      status,
    };

    setApplications([...applications, newApplication]);
    setCompany("");
    setRole("");
    setStatus("Applied");
  };

  const deleteApplication = (id) => {
    setApplications(applications.filter((job) => job.id !== id));
  };

  return (
    <main className="app">
      <aside className="sidebar">
        <h2>Career Track</h2>

        <nav>
          <a href="#">Dashboard</a>
          <a href="#">Applications</a>
          <a href="#">Analytics</a>
          <a href="#">Settings</a>
        </nav>
      </aside>

      <section className="content">
        <header className="header">
          <div>
            <p>Welcome back, Monique</p>
            <h1>Job Search Dashboard</h1>
          </div>
        </header>

        <section className="form">
          <input
            type="text"
            placeholder="Company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />

          <input
            type="text"
            placeholder="Position"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />

          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Test">Test</option>
            <option value="Offer">Offer</option>
          </select>

          <button onClick={addApplication}>+ Add Application</button>
        </section>

        <section className="cards">
          <article>
            <span>Total Applications</span>
            <strong>{applications.length}</strong>
          </article>

          <article>
            <span>Interviews</span>
            <strong>
              {applications.filter((job) => job.status === "Interview").length}
            </strong>
          </article>

          <article>
            <span>Tests</span>
            <strong>
              {applications.filter((job) => job.status === "Test").length}
            </strong>
          </article>

          <article>
            <span>Offers</span>
            <strong>
              {applications.filter((job) => job.status === "Offer").length}
            </strong>
          </article>
        </section>

        <section className="panel">
          <h2>Recent Applications</h2>

          <div className="table">
            {applications.map((job) => (
              <div className="row" key={job.id}>
                <div>
                  <strong>{job.role}</strong>
                  <span>{job.company}</span>
                </div>

                <div className="actions">
                  <span className="status">{job.status}</span>

                  <button
                    className="delete-btn"
                    onClick={() => deleteApplication(job.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

export default App;