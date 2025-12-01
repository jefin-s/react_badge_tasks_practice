import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditPage = () => {
  const navigate = useNavigate()
  const { id } = useParams();
  console.log(id);
  const [detailedData, setDetailedData] = useState({
    name: "",
  });

  useEffect(() => {
    const fetchwithid = async () => {
      const response = await axios.get(`http://localhost:3001/users/${id}`);
      const data = response.data;

      console.log(data);
      setDetailedData(data);
    };
    fetchwithid();
  }, []);
  const updatethevalue = (id) => {
    try {
      axios.put(`http://localhost:3001/users/${id}`, detailedData);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div style={{ display: "flex" }}>
      <input
        type="text"
        value={detailedData.name}
        onChange={(e) =>
          setDetailedData({ ...detailedData, name: e.target.value })
        }
      />
      <button
        onClick={() => {
          updatethevalue(id);
          navigate('/')
        }}
      >
        update
      </button>
    </div>
  );
};

export default EditPage;
