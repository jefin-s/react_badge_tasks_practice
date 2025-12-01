import React from "react";

function FocusBlur() {
  const [error, setError] = React.useState("");

  const handleBlur = (e) => {
    if (e.target.value.length < 3) {
      setError("Name must be at least 3 characters");
    } else {
      setError("");
    }
  };

  return (
    <div>
      <input 
        onFocus={() => console.log("Started typing…")}
        onBlur={handleBlur}
        placeholder="Enter name"
      />
      {error && <p style={{color: "red"}}>{error}</p>}
    </div>
  );
}
export default FocusBlur
