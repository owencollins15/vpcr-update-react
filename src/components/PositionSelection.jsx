import React from "react";
import { useNavigate } from "react-router-dom";
import { CustomButton } from "./CustomButton";
import { getPosition } from "./Data";

function PositionList() {
  const navigate = useNavigate();
  return (
    <div classname="ps-list-container">
      <h1 className="ps-lis-title">Position List</h1>
      <CustomButton label="back" handleClick={() => navigate("/")} />
      <p>Click edit to edit positions</p>
      {getPosition().map((pos) => (
        <div key={pos.id} className="ps-list-item">
          <span>{pos.name}</span>
          <CustomButton
            label="edit"
            handleClick={() => navigate(`/position/${pos.id}/setup`)}
          />
        </div>
      ))}
    </div>
  );
}

export default PositionList;
