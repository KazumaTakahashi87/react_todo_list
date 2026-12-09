import { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (text.trim() === "") return; // 空なら、何もしない
    setTodos([
      ...todos,
      { id: crypto.randomUUID(), text: text, completed: false },
    ]);
    setText("");
  };

  const handleToggle = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const handleDelete = (id) => {
    if (!window.confirm("本当によろしいですか？")) return;
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const total = todos.length;
  const completedCount = todos.filter((todo) => todo.completed).length;
  const incompleteCount = total - completedCount;

  return (
    <div>
      <h1>ToDo リスト</h1>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleAdd}>保存</button>
      <p>
        全てのタスク：{total}　完了済み：{completedCount}　未完了：
        {incompleteCount}
      </p>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => handleToggle(todo.id)}
            />
            {todo.text}
            <button>編集</button>
            <button onClick={() => handleDelete(todo.id)}>削除</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
