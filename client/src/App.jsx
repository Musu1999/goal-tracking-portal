import { useState } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [target, setTarget] = useState("");
  const [weightage, setWeightage] = useState("");

  const handleSubmit = () => {
    alert("Goal Submitted Successfully");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0f172a",
        color: "white",
        padding: "40px",
        fontFamily: "Arial",
      }}
    >
      <h1>Goal Tracking Portal</h1>

      <div
        style={{
          background: "#1e293b",
          padding: "20px",
          borderRadius: "10px",
          width: "400px",
          marginTop: "30px",
        }}
      >
        <h2>Create Goal</h2>

        <input
          type="text"
          placeholder="Goal Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "10px",
          }}
        />

        <input
          type="number"
          placeholder="Target"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "10px",
          }}
        />

        <input
          type="number"
          placeholder="Weightage"
          value={weightage}
          onChange={(e) => setWeightage(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "10px",
          }}
        />

        <button
          onClick={handleSubmit}
          style={{
            padding: "10px 20px",
            marginTop: "20px",
            background: "#3b82f6",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Submit Goal
        </button>
      </div>
    </div>
  );
}

export default App;