import { createContext, useEffect, useState } from "react";
import { jobs } from "../data/jobs";

export const JobsContext = createContext();

export function JobsProvider({ children }) {
  const [applications, setApplications] = useState(() => {
    const savedJobs = localStorage.getItem("careerTrackJobs");

    return savedJobs ? JSON.parse(savedJobs) : jobs;
  });

  useEffect(() => {
    localStorage.setItem(
      "careerTrackJobs",
      JSON.stringify(applications)
    );
  }, [applications]);

  return (
    <JobsContext.Provider
      value={{
        applications,
        setApplications,
      }}
    >
      {children}
    </JobsContext.Provider>
  );
}