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
      total: applications.filter(
        (job) => job.status === "Applied"
      ).length,
    },
    {
      name: "Interview",
      total: applications.filter(
        (job) => job.status === "Interview"
      ).length,
    },
    {
      name: "Test",
      total: applications.filter(
        (job) => job.status === "Test"
      ).length,
    },
    {
      name: "Offer",
      total: applications.filter(
        (job) => job.status === "Offer"
      ).length,
    },
  ];

  return (
    <>
      <h1>Analytics</h1>

      <div
        style={{
          background: "white",
          padding: "24px",
          borderRadius: "20px",
          height: "400px",
        }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}

export default Analytics;