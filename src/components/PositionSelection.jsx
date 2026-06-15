import React from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { CustomButton } from "./CustomButton";

export const position = [
  { id: 1, name: "position 1" },
  { id: 2, name: "position 2" },
  { id: 3, name: "position 3" },
  { id: 4, name: "position 4" },
];

function PositionList() {
  const navigate = useNavigate();
  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h1 style={{ borderBottom: "2px solid black", paddingBottom: "10px" }}>
        Position List
      </h1>
      <CustomButton label="back" handleClick={() => navigate("/")} />
      <p>Click edit to edit positions</p>
      {position.map((pos) => (
        <div
          key={pos.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "12px",
            marginBottom: "8px",
            border: "1px solid #ccc",
            borderRadius: "6px",
          }}
        >
          <span>{pos.name}</span>
          <CustomButton label="edit" handleClick={() => pos.name} />
        </div>
      ))}
    </div>
  );
}

export default PositionList;
