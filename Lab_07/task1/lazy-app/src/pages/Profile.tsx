import "./Profile.css";

function Profile() {
  return (
    <div className="profile">
      <h1>Profile</h1>
      <div className="profile-card">
        <div className="avatar">JD</div>
        <h2>John Doe</h2>
        <p className="email">john.doe@example.com</p>
        <div className="profile-info">
          <div className="info-item">
            <span className="label">Role:</span>
            <span className="value">Administrator</span>
          </div>
          <div className="info-item">
            <span className="label">Joined:</span>
            <span className="value">January 2024</span>
          </div>
          <div className="info-item">
            <span className="label">Location:</span>
            <span className="value">New York, USA</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
