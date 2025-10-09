import React, { useEffect, useState, useCallback } from "react";
import Navbar from "../../components/Layout/Navbar";
import axios from "axios";
import TodoCard from "../../components/TodoCard/TodoCardList";
import toast from "react-hot-toast";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("incomplete");
  const [showDropdown, setShowDropdown] = useState(false);

  const BASE_URL = process.env.REACT_APP_BACKEND_URL || "http://localhost:5000";

  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("todoapp")) || null;
    } catch (e) {
      return null;
    }
  })();
  const token = user?.token;

  const fetchTodos = useCallback(async () => {
    if (!token) return;
    try {
      const res = await axios.get(`${BASE_URL}/todo/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTodos(res.data.todos || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load tasks.");
    }
  }, [token, BASE_URL]);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const filteredTodos = todos.filter((t) => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === "all" ||
      (filter === "complete" && t.isCompleted) ||
      (filter === "incomplete" && !t.isCompleted);
    return matchesSearch && matchesFilter;
  });

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="add-task">
          <h1>Your Tasks</h1>
          <input
            type="search"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* Custom Dropdown */}
          <div
            className="custom-dropdown"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <span>{filter.charAt(0).toUpperCase() + filter.slice(1)}</span>
            <span className={`arrow ${showDropdown ? "up" : "down"}`}>▼</span>
            {showDropdown && (
              <div className="dropdown-options">
                <div
                  onClick={() => {
                    setFilter("all");
                    setShowDropdown(false);
                  }}
                >
                  All
                </div>
                <div
                  onClick={() => {
                    setFilter("complete");
                    setShowDropdown(false);
                  }}
                >
                  Complete
                </div>
                <div
                  onClick={() => {
                    setFilter("incomplete");
                    setShowDropdown(false);
                  }}
                >
                  Incomplete
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="todo-list">
          {filteredTodos.length === 0 ? (
            <p className="no-task">No tasks found</p>
          ) : (
            filteredTodos.map((todo) => <TodoCard key={todo._id} todo={todo} />)
          )}
        </div>
      </div>
    </>
  );
};

export default TodoList;
