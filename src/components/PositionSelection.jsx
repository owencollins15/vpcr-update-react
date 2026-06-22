import React from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { CustomButton } from "./CustomButton";
import { getPosition } from "./Data";

function PositionList() {
  const navigate = useNavigate();
  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h1 style={{ borderBottom: "2px solid black", paddingBottom: "10px" }}>
        Position List
      </h1>
      <CustomButton label="back" handleClick={() => navigate("/")} />
      <p>Click edit to edit positions</p>
      {getPosition().map((pos) => (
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
