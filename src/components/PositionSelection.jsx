import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CustomButton } from "./CustomButton";
import { getPosition } from "./Data";

function PositionList() {
  const navigate = useNavigate();
  const [positions, setPositions] = useState([]); //creates positions variable that starts an empty array

  useEffect(() => {
    getPosition().then((data) => setPositions(data)); //after component renders run only once, getPosition()returns a promise from inside my fetch
  }, []); //empty array to run once

  return (
    <div className="ps-list-container">
      <h1 className="ps-list-title">Position List</h1>
      <CustomButton label="back" handleClick={() => navigate("/")} />
      <p>Click edit to edit positions</p>
      {positions.map((pos) => (
        <div key={pos.positions_id} className="ps-list-item">
          <span>{pos.positions_name}</span>
          <CustomButton
            label="edit"
            handleClick={() => navigate(`/position/${pos.positions_id}/setup`)}
          />
        </div>
      ))}
    </div>
  );
}

export default PositionList;
