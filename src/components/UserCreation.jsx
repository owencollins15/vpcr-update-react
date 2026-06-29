import { useState } from "react";
import { CustomButton } from "./CustomButton";
import { useNavigate } from "react-router-dom";
import "./UserCreation.css";
import MultiSelectDropdown from "./MultiSelectDropDown";
import { getResponsibilities, getSupervisors, getPosition } from "./Data";
import SearchQuery from "./SearchQuery";

function UserCreation() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    password: "",
    confirmPassword: "",
    supervisor: "",
    position: "",
    responsibilities: [],
  });

  const navigate = useNavigate(); //allow navigation from useNavigate
  const [users, setUsers] = useState(() =>
    JSON.parse(localStorage.getItem("users") || "[]"),
  );

  //handles text and dropdown inputs
  const handleChange = (chnge) => {
    const { name, value } = chnge.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreate = () => {
    const updated = [...users, formData];
    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));
    setFormData({
      firstName: "",
      lastName: "",
      username: "",
      password: "",
      confirmPassword: "",
      supervisor: "",
      position: "",
      responsibilities: [],
    });
  };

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
          <MultiSelectDropdown
            label="Supervisor"
            options={getSupervisors().map((s) => s.name)}
            selected={formData.supervisor}
            onChange={(val) =>
              setFormData((prev) => ({ ...prev, supervisor: val }))
            }
            single
          />
        </div>

        <div className="uc-field">
          <MultiSelectDropdown
            label="Position"
            options={getPosition().map((p) => p.name)}
            selected={formData.position}
            onChange={(val) =>
              setFormData((prev) => ({ ...prev, position: val }))
            }
            single
          />
        </div>

        <div className="uc-field">
          <MultiSelectDropdown
            label="Responsibilities"
            options={getResponsibilities().map((r) => r.name)}
            selected={formData.responsibilities}
            onChange={(val) =>
              setFormData((prev) => ({ ...prev, responsibilities: val }))
            }
          />
        </div>
      </div>
      <div className="uc-actions">
        <CustomButton label="Create User" handleClick={handleCreate} />
        <CustomButton label="Cancel" handleClick={() => {}} />
      </div>

      <div className="uc-search">
        {/*Searchable Query to search created users */}
        <h2>Search Users</h2>
        <SearchQuery
          items={users}
          fields={["firstName", "lastName", "username"]}
          placehold="Search by name or username "
          renderItem={(u) => `${(u.firstName, u.lastName, u.username)}`}
          onSelect={(user) => setFormData(user)}
        />
      </div>
    </div>
  );
}

export default UserCreation;
