import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const Json = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState([]);

  const [isEditing, setIsediting] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  useEffect(() => {
    const fetchUserlist = async () => {
      try {
        const response = await axios("http://localhost:3001/users");
        const data = response.data;
        setUser(data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchUserlist();
  }, []);

  const remove = async (id) => {
    try {
      // this is deleted from backend not
      await axios.delete(`http://localhost:3001/users/${id}`);
      setUser(user.filter((item) => item.id != id));
    } catch (error) {
      console.log(error);
    }
  };
  // const startediting = (id) => {
  //   setIsediting(true);
  //   setCurrentId(id);
  // };

  return (
    <div>
      <ul>
        {user.map((item, i) => {
          return (
            <li key={i}>
              {item.name}{" "}
              <span>
                <button
                  onClick={() => {
                    remove(item.id);
                  }}
                >
                  remove
                </button>

                <span>
                  <button
                    onClick={() => {
                    
                      navigate(`/edit/${item.id}`)
                    }}
                  >
                    put
                  </button>
                </span>
              </span>
            </li>
          );
        })}
      </ul>
      <button
        onClick={() => {
          navigate("/addname");
        }}
      >
        Add names
      </button>
    </div>
  );
};

export default Json;
