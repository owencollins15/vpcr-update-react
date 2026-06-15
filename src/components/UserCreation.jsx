import { useState } from "react";
import { CustomButton } from "./CustomButton";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import "./UserCreation.css";

function UserCreation() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    password: "",
    confirmPassword: "",
    supervisor: "",
    responsibilities: [],
  });
  //handles text and dropdown inputs
  const handleChange = (chnge) => {
    const { name, value } = chnge.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const navigate = useNavigate(); //allow navigation from useNavigate
  return (
    <div className="uc-container">
      <h1 className="uc-title">Create User</h1>
      <CustomButton label="back" handleClick={() => navigate("/")} />
      <div className="uc-grid">
        <div className="uc-field">
          <label>First Name</label>
          <input
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
          />
        </div>

        <div className="uc-field">
          <label>Last Name</label>
          <input
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
          />
        </div>

        <div className="uc-field">
          <label>Username</label>
          <input
            name="username"
            value={formData.username}
            onChange={handleChange}
          />
        </div>

        <div className="uc-field">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        <div className="uc-field">
          <label>Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
        </div>

        <div className="uc-field">
          <label>Supervisor</label>
          <input
            name="supervisor"
            value={formData.supervisor}
            onChange={handleChange}
          />
        </div>

        <div className="uc-field">
          <label>Position</label>
          <input
            name="position"
            value={formData.responsibilities}
            onChange={handleChange}
          />
        </div>

        <div className="uc-field">
          <label>Responsibilities</label>
          <input
            name="responsibilities"
            value={formData.responsibilities}
            onChange={handleChange}
          />
        </div>
      </div>
      <div className="uc-actions">
        <CustomButton label="Create User" handleClick={() => {}} />
        <CustomButton label="Cancel" handleClick={() => {}} />
      </div>
    </div>
  );
}

export default UserCreation;
