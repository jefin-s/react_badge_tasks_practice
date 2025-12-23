import React, { useState } from "react";

const TodoUi = () => {
  const [todos, settodos] = useState([]);
  const [todo, settodo] = useState("");
  const [isEditing, setIsediting] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(null);
  const [updatedtask, setUpdatedtask] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const addtodo = () => {
    if (todo.trim() === "") return;
    settodos([...todos, todo]);
    settodo("");
  };
  const removeitem = (index) => {
    const deleteditem = todos.filter((_, v) => v != index);
    settodos(deleteditem);
    localStorage.setItem("deleteditem", JSON.stringify(deleteditem));
  };

  const startediting = (index) => {
    setIsediting(true);
    setCurrentIndex(index);
    setUpdatedtask(todos[index]);
  };

  const savetodo = () => {
    const updatedList = [...todos];
    updatedList[currentIndex] = updatedtask;
    settodos(updatedList);
    setIsediting(false);
    setCurrentIndex(null);
    setUpdatedtask("");
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Search todos..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      {!isEditing && (
        <div style={{ display: "flex" }}>
          <input
            type="text"
            onChange={(e) => settodo(e.target.value)}
            value={todo}
          />
          <button onClick={addtodo}>Add todo</button>
        </div>
      )}

      <ul>
        {todos
          .filter((item) =>
            item.toLowerCase().includes(searchQuery.toLowerCase())
          )

          .map((item, index) => {
            return (
              <li>
                {isEditing && currentIndex == index ? (
                  <div>
                    <input
                      type="text"
                      value={currentIndex === index ? updatedtask : item}
                      onChange={(e) => setUpdatedtask(e.target.value)}
                    />
                    <button onClick={savetodo}>savetodo</button>
                    <button
                      onClick={() => {
                        startediting(index);
                      }}
                    >
                      Edit
                    </button>
                  </div>
                ) : (
                  <div style={{ display: "flex" }}>
                    <h3>
                      {item}
                      <span>
                        <button onClick={() => removeitem(index)}>
                          remove
                        </button>
                        <button
                          onClick={() => {
                            startediting(index);
                          }}
                        >
                          Edit
                        </button>
                      </span>
                    </h3>
                  </div>
                )}
              </li>
            );
          })}
      </ul>
    </div>
  );
};

export default TodoUi;
