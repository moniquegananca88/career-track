import { useContext, useState } from "react";
import { JobsContext } from "../context/JobsContext";

function Applications() {
  const { applications, setApplications } = useContext(JobsContext);

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredApplications = applications.filter((job) => {
    const matchesSearch =
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.role.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || job.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const resetForm = () => {
    setCompany("");
    setRole("");
    setStatus("Applied");
    setEditingId(null);
  };

  const saveApplication = () => {
    if (!company || !role) return;

    if (editingId) {
      setApplications(
        applications.map((job) =>
          job.id === editingId ? { ...job, company, role, status } : job
        )
      );

      resetForm();
      return;
    }

    const newApplication = {
      id: Date.now(),
      company,
      role,
      status,
    };

    setApplications([...applications, newApplication]);
    resetForm();
  };

  const editApplication = (job) => {
    setEditingId(job.id);
    setCompany(job.company);
    setRole(job.role);
    setStatus(job.status);
  };

  const deleteApplication = (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this application?");

    if (!confirmed) return;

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

        <button onClick={saveApplication}>
          {editingId ? "Save Changes" : "+ Add Application"}
        </button>
      </section>

      {editingId && (
        <button className="cancel-btn" onClick={resetForm}>
          Cancel edit
        </button>
      )}

      <section className="filters">
        <input
          type="text"
          placeholder="Search by company or position..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All statuses</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Test">Test</option>
          <option value="Offer">Offer</option>
        </select>
      </section>

      <section className="panel">
        <h2>Recent Applications</h2>

        <div className="table">
          {filteredApplications.map((job) => (
            <div className="row" key={job.id}>
              <div>
                <strong>{job.role}</strong>
                <span>{job.company}</span>
              </div>

              <div className="actions">
                <span className="status">{job.status}</span>

                <button className="edit-btn" onClick={() => editApplication(job)}>
                  Edit
                </button>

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