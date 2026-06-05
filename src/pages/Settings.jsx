import { useEffect, useState } from "react";

function Settings() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  return (
    <>
      <h1>Settings</h1>

      <section className="panel">
        <h2>Application Settings</h2>

        <div className="settings-list">
          <div className="setting-item">
            <div>
              <strong>Dark Mode</strong>
              <p>Change the app appearance.</p>
            </div>

            <button type="button" onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? "Enabled" : "Disabled"}
            </button>
          </div>

          <div className="setting-item">
            <div>
              <strong>Notifications</strong>
              <p>Receive updates about your applications.</p>
            </div>

            <button
              type="button"
              onClick={() => setNotifications(!notifications)}
            >
              {notifications ? "Enabled" : "Disabled"}
            </button>
          </div>

          <div className="setting-item">
            <div>
              <strong>Profile Settings</strong>
              <p>Manage your personal information.</p>
            </div>

            <button type="button" disabled>
              Coming soon
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Settings;