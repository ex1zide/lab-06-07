import "./Settings.css";

function Settings() {
  return (
    <div className="settings">
      <h1>Settings</h1>
      <div className="settings-section">
        <h2>General Settings</h2>
        <div className="setting-item">
          <label>Email Notifications</label>
          <input type="checkbox" defaultChecked />
        </div>
        <div className="setting-item">
          <label>Dark Mode</label>
          <input type="checkbox" />
        </div>
        <div className="setting-item">
          <label>Language</label>
          <select>
            <option>English</option>
            <option>Spanish</option>
            <option>French</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default Settings;
