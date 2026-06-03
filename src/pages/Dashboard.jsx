import { useContext } from "react";
import { JobsContext } from "../context/JobsContext";

function Dashboard() {
  const { applications } = useContext(JobsContext);

  return (
    <>
      <h1>Dashboard</h1>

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
    </>
  );
}

export default Dashboard;