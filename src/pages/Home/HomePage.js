import React, { useEffect, useState, useCallback } from "react";
import Navbar from "../../components/Layout/Navbar";
import TodoCard from "../../components/TodoCard/TodoCard";
import axios from "axios";
import toast from "react-hot-toast";
import "./HomePage.css";

const HomePage = () => {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isCompleted, setIsCompleted] = useState(false); // ✅ Add status
  const [editTodo, setEditTodo] = useState(null);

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
      toast.error("Failed to load tasks. Please login again.");
    }
  }, [token, BASE_URL]);

  useEffect(() => { fetchTodos(); }, [fetchTodos]);

  // Create Task
  const handleCreateTodo = async (e) => {
    e.preventDefault();
    if (!title || !description) return toast.error("All fields required!");

    try {
      const res = await axios.post(
        `${BASE_URL}/todo/create`,
        { title, description, isCompleted }, // ✅ send status
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(res.data.msg);
      setShowModal(false);
      setTitle("");
      setDescription("");
      setIsCompleted(false); // reset status
      setTodos(prev => [res.data.todo, ...prev]);
    } catch (error) {
      console.error(error);
      toast.error("Error creating task");
    }
  };

  // Update Task
  const handleUpdateTodo = async (e) => {
    e.preventDefault();
    if (!title || !description) return toast.error("All fields required!");

    try {
      const res = await axios.put(
        `${BASE_URL}/todo/${editTodo._id}`,
        { title, description, isCompleted }, // ✅ update status
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(res.data.msg);
      setTodos(prev => prev.map(t => (t._id === editTodo._id ? res.data.todo : t)));
      setShowModal(false);
      setEditTodo(null);
      setTitle("");
      setDescription("");
      setIsCompleted(false);
    } catch (error) {
      console.error(error);
      toast.error("Update failed");
    }
  };

  const handleEditClick = (todo) => {
    setEditTodo(todo);
    setTitle(todo.title);
    setDescription(todo.description);
    setIsCompleted(todo.isCompleted); // ✅ set current status
    setShowModal(true);
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${BASE_URL}/todo/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTodos(prev => prev.filter(t => t._id !== id));
      toast.success("Task deleted");
    } catch (error) {
      console.error(error);
      toast.error("Delete failed");
    }
  };

  const handleToggleStatus = async (todo) => {
    try {
      const res = await axios.put(
        `${BASE_URL}/todo/${todo._id}`,
        { isCompleted: !todo.isCompleted },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTodos(prev => prev.map(t => (t._id === todo._id ? res.data.todo : t)));
    } catch (error) {
      console.error(error);
      toast.error("Failed to update status");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="add-task">
          <h1>Your Tasks</h1>
          <input
            type="search"
            placeholder="Search your task"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn btn-primary" onClick={() => { setShowModal(true); setEditTodo(null); setIsCompleted(false); }}>
            Create Task
          </button>
        </div>

        {showModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <h3>{editTodo ? "Edit Task" : "Create New Task"}</h3>
              <form onSubmit={editTodo ? handleUpdateTodo : handleCreateTodo}>
                <input
                  type="text"
                  placeholder="Enter title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                <textarea
                  placeholder="Enter description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
                <div className="modal-status">
                  <label>
                    <input
                      type="checkbox"
                      checked={isCompleted}
                      onChange={(e) => setIsCompleted(e.target.checked)}
                    />
                    Complete
                  </label>
                </div>
                <div className="modal-buttons">
                  <button type="submit" className="btn btn-success">
                    {editTodo ? "Update Task" : "Save Task"}
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => { setShowModal(false); setEditTodo(null); setTitle(""); setDescription(""); setIsCompleted(false); }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="todo-list">
          {todos.length === 0 ? (
            <p className="no-task">No tasks found</p>
          ) : (
            todos
              .filter(t => t.title.toLowerCase().includes(search.toLowerCase()))
              .map(todo => (
                <TodoCard
                  key={todo._id}
                  todo={todo}
                  onDelete={deleteTodo}
                  onEdit={handleEditClick}
                  onToggleStatus={handleToggleStatus}
                />
              ))
          )}
        </div>
      </div>
    </>
  );
};

export default HomePage;
