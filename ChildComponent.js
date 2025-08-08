import React from "react";

function ChildComponent({ count, userName }) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", marginTop: "10px" }}>
      <h2>Xin chào: {userName}</h2>
      <p>Bạn đã bấm: {count} lần</p>
    </div>
  );
}

export default ChildComponent;
