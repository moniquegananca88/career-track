import { useContext, useState } from "react";
import { JobsContext } from "../context/JobsContext";
import { supabase } from "../services/supabaseClient";

function Applications() {
  const { applications, fetchApplications } = useContext(JobsContext);

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredApplications = applications.filter((job) => {
    const matchesSearch =
      job.company?.toLowerCase().includes(search.toLowerCase()) ||
      job.role?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === "All" || job.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const resetForm = () => {
    setCompany("");
    setRole("");
    setStatus("Applied");
    setEditingId(null);
  };

  const saveApplication = async () => {
    const companyValue = company.trim();
    const roleValue = role.trim();

    if (!companyValue || !roleValue) {
      alert("Preenche a empresa e a posição.");
      return;
    }

    if (editingId) {
      const { error } = await supabase
        .from("applications")
        .update({
          company: companyValue,
          role: roleValue,
          status,
        })
        .eq("id", editingId);

      if (error) {
        console.error("Error updating application:", error);
        alert(error.message);
        return;
      }

      await fetchApplications();
      resetForm();
      return;
    }

    const { data, error } = await supabase
      .from("applications")
      .insert([
        {
          company: companyValue,
          role: roleValue,
          status,
        },
      ])
      .select();

    console.log("Inserted application:", data);
    console.log("Insert error:", error);

    if (error) {
      console.error("Error creating application:", error);
      alert(error.message);
      return;
    }

    await fetchApplications();
    resetForm();
  };

  const editApplication = (job) => {
    setEditingId(job.id);
    setCompany(job.company || "");
    setRole(job.role || "");
    setStatus(job.status || "Applied");
  };

  const deleteApplication = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    const { error } = await supabase
      .from("applications")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("Error deleting application:", error);
      alert(error.message);
      return;
    }

    await fetchApplications();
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

        <button type="button" onClick={saveApplication}>
          {editingId ? "Save Changes" : "+ Add Application"}
        </button>
      </section>

      {editingId && (
        <button type="button" className="cancel-btn" onClick={resetForm}>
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

                <button
                  type="button"
                  className="edit-btn"
                  onClick={() => editApplication(job)}
                >
                  Edit
                </button>

                <button
                  type="button"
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