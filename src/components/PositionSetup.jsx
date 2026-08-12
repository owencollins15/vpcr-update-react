import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getResponsibilities,
  getSupervisors,
  getPosition,
  getDivision,
  getQueues,
} from "./Data";
import MultiSelectDropdown from "./MultiSelectDropDown";
import { CustomButton } from "./CustomButton";
import "./PositionSetup.css";

export default function positionSetup() {
  const { id } = useParams(); //used to grab specific id from url
  const navigate = useNavigate();

  const [position, setPosition] = useState(null);
  const [divisions, setDivisions] = useState([]);
  const [supervisors, setSupervisors] = useState([]);
  const [responsibilities, setResponsibilities] = useState([]);
  const [queues, setQueues] = useState([]);

  useEffect(() => {
    getPosition().then((data) =>
      setPosition(data.find((p) => p.positions_id === Number(id))),
    );
    getDivision().then(setDivisions);
    getSupervisors().then(setSupervisors);
    getResponsibilities().then(setResponsibilities);
    getQueues().then(setQueues);
  }, [id]);

  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem(`position_${id}`);
    return saved
      ? JSON.parse(saved)
      : {
          division: "",
          supervisor: "",
          responsibilities: [],
          queues: [],
        };
  });
  const handleChange = (chnge) => {
    const { name, value } = chnge.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    localStorage.setItem(`position_${id}`, JSON.stringify(formData));
    navigate("/positions");
  };
  return (
    <div className="ps-container">
      <h1 className="ps-title">{position?.positions_name}</h1>

      <div className="ps-field">
        <MultiSelectDropdown
          label="Division"
          options={divisions.map((d) => d.divisions_name)}
          selected={formData.division}
          onChange={(val) =>
            setFormData((prev) => ({ ...prev, division: val }))
          }
          single
        />
      </div>

      <div className="ps-field">
        <MultiSelectDropdown
          label="Supervisor"
          options={supervisors.map((s) => s.supervisor_name)}
          selected={formData.supervisor}
          onChange={(val) =>
            setFormData((prev) => ({ ...prev, supervisor: val }))
          }
          single
        />
      </div>

      <div className="ps-field">
        <MultiSelectDropdown
          label="Responsibilities"
          options={responsibilities.map((r) => r.responsibilities_name)}
          selected={formData.responsibilities}
          onChange={(val) =>
            setFormData((prev) => ({ ...prev, responsibilities: val }))
          }
        />
      </div>

      <div className="ps-field">
        <MultiSelectDropdown
          label="Queues"
          options={queues.map((q) => q.queues_name)}
          selected={formData.queues}
          onChange={(val) => setFormData((prev) => ({ ...prev, queues: val }))}
        />
      </div>

      <div className="ps-actions">
        <CustomButton label="Save" handleClick={handleSave} />
        <CustomButton
          label="Cancel"
          handleClick={() => navigate("/positions")}
        />
      </div>
    </div>
  );
}
