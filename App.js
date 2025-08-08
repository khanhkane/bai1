import React, { useState } from "react";
import ChildComponent from "./ChildComponent";

export default function App() {
  const [count, setCount] = useState(0);
  const [userName, setUserName] = useState("Khánh");

  return (
    <div style={{ padding: "20px" }}>
    <h1>Ứng dụng đếm số</h1>
      <button onClick={() => setCount(count + 1)}>Tăng</button>
      <button onClick={() => setCount(0)}>Reset</button>

      <ChildComponent count={count} userName={userName} />
    </div>
  );
}
