import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddName = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");

  const Addnewname = async (e) => {
    e.preventDefault();
    try {
      if (name.trim() === "") return;
      await axios.post("http://localhost:3001/users", { name });
    } catch (err) {}
    navigate("/");
  };
  return (
    <div>
      <h1>{name}</h1>
      <form onSubmit={Addnewname}>
        <input
          type="text"
          name=""
          id=""
          placeholder="Enter your name"
          onChange={(e) => setName(e.target.value)}
        />
        <input type="submit" />
      </form>
    </div>
  );
};

export default AddName;
