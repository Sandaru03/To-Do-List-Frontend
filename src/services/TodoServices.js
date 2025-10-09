// import axios from "axios";

// const user = JSON.parse(localStorage.getItem("todoapp"));

// // Set Axios base URL from environment variable
// axios.defaults.baseURL = process.env.REACT_APP_BACKEND_URL;

// // Set Authorization header if user logged in
// if (user && user.token) {
//   axios.defaults.headers.common["Authorization"] = `Bearer ${user.token}`;
// }

// // CREATE TODO
// const createTodo = (data) => axios.post("/todo/create", data);

// // GET ALL TODOS
// const getAllTodo = (userId) => axios.get(`/todo/${userId}`);

// // UPDATE TODO
// const updateTodo = (id, data) => axios.put(`/todo/${id}`, data);

// // DELETE TODO
// const deleteTodo = (id) => axios.delete(`/todo/${id}`);

// const TodoServices = { createTodo, getAllTodo, updateTodo, deleteTodo };
// export default TodoServices;
