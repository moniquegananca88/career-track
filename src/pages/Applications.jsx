import { useContext, useState } from "react";
import { JobsContext } from "../context/JobsContext";

function Applications() {
  const { applications, setApplications } = useContext(JobsContext);

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");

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
    <>
      <h1>Applications</h1>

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
    </>
  );
}

export default Applications;