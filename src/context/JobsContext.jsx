import { createContext, useEffect, useState } from "react";
import { supabase } from "../services/supabaseClient";

export const JobsContext = createContext();

export function JobsProvider({ children }) {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchApplications = async () => {
    const { data, error } = await supabase
      .from("applications")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching applications:", error);
      setLoading(false);
      return;
    }

    setApplications(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  return (
    <JobsContext.Provider
      value={{
        applications,
        setApplications,
        loading,
        fetchApplications,
      }}
    >
      {children}
    </JobsContext.Provider>
  );
}