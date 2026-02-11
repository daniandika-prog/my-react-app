import { useState, useEffect } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  function addTodo() {
    if (input === "") return;

    setTodos([...todos, input]);
    setInput("");
  }
  function deleteTodo(index) {
  const newTodos = todos.filter((_, i) => i !== index);
  setTodos(newTodos);
}
useEffect(() => {
  const savedTodos = JSON.parse(localStorage.getItem("todos"));
  if (savedTodos) {
    setTodos(savedTodos);
  }

}, []);
  return (
    <div>
      <h1>Todo List</h1>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Tulis todo..."
      />

      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((todo, index) => (
  <li key={index}>
    {todo}
    <button onClick={() => deleteTodo(index)}>X</button>
  </li>
))}
      </ul>
    </div>
  );
}

export default App;
