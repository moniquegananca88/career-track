import { useContext } from "react";
import { JobsContext } from "../context/JobsContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Analytics() {
  const { applications } = useContext(JobsContext);

  const data = [
    {
      name: "Applied",
      total: applications.filter((job) => job.status === "Applied").length,
    },
    {
      name: "Interview",
      total: applications.filter((job) => job.status === "Interview").length,
    },
    {
      name: "Test",
      total: applications.filter((job) => job.status === "Test").length,
    },
    {
      name: "Offer",
      total: applications.filter((job) => job.status === "Offer").length,
    },
  ];

  return (
    <>
      <h1>Analytics</h1>

  <div className="panel">
    <h2>Status Distribution</h2>

    <div className="chart-container">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar
    dataKey="total"
    fill="#19b13a"
    radius={[8, 8, 0, 0]}
    barSize={30}
  />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
    </>
  );
}

export default Analytics;