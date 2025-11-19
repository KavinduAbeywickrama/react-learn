import { useState } from "react";
import { useNavigate } from "react-router-dom";

function FormExample() {
  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    bio: "",
    profilePic: "",
  });

  const navigate = useNavigate();

  const goHome = () => {
    navigate("/");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.fullName.trim()) {
      navigate("/success", { state: { name: formData.fullName } });
    }

    console.log("Submitted:", formData);
  };

  return (
    <div className="form-card">
      <form onSubmit={handleSubmit}>
        <h2 className="form-title">Profile Form</h2>

        <label className="form-label">Full name</label>
        <input
          type="text"
          placeholder="Enter full name"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          className="form-input"
        />

        <label className="form-label">User name</label>
        <input
          type="text"
          placeholder="Enter username"
          name="username"
          value={formData.username}
          onChange={handleChange}
          className="form-input"
        />

        <label className="form-label">Bio</label>
        <input
          type="text"
          placeholder="Tell us about yourself"
          name="bio"
          value={formData.bio}
          onChange={handleChange}
          className="form-input"
        />

        <label className="form-label">Profile pic</label>
        <input
          type="text"
          placeholder="https://example.com/profile.jpg"
          name="profilePic"
          value={formData.profilePic}
          onChange={handleChange}
          className="form-input"
        />

        <button type="submit" className="submit-btn">
          Submit
        </button>
      </form>

      <button className="home-btn" onClick={goHome}>
        Go Home
      </button>
    </div>
  );
}

export default FormExample;
