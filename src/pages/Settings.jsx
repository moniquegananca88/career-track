import { supabase } from "../services/supabaseClient";

function Settings() {
  const testConnection = async () => {
    const { data, error } = await supabase
      .from("applications")
      .select("*");

    console.log("DATA:", data);
    console.log("ERROR:", error);
  };

  return (
    <>
      <h1>Settings</h1>

      <button onClick={testConnection}>
        Test Supabase Connection
      </button>
    </>
  );
}

export default Settings;