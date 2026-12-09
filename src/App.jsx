import { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (trimmed === "") return;
    setTodos([
      ...todos,
      { id: crypto.randomUUID(), text: trimmed, completed: false },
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

  const handleEditStart = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const handleEditSave = (id) => {
    const trimmed = editText.trim();
    if (trimmed === "") return; // 空なら保存しない（キャンセルで抜けられる）
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, text: trimmed } : todo)),
    );
    setEditingId(null);
  };

  const handleEditCancel = () => {
    setEditingId(null);
  };

  const total = todos.length;
  const completedCount = todos.filter((todo) => todo.completed).length;
  const incompleteCount = total - completedCount;

  return (
    <div className="app">
      <h1>ToDo リスト</h1>

      <form className="add-form" onSubmit={handleAdd}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="やることを入力"
        />
        <button type="submit">保存</button>
      </form>

      <p className="count">
        全てのタスク：{total}　完了済み：{completedCount}　未完了：
        {incompleteCount}
      </p>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className="todo-item">
            {editingId === todo.id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={() => handleEditSave(todo.id)}>保存</button>
                <button onClick={handleEditCancel}>キャンセル</button>
              </>
            ) : (
              <>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggle(todo.id)}
                />
                <span
                  className={todo.completed ? "todo-text done" : "todo-text"}
                >
                  {todo.text}
                </span>
                <button onClick={() => handleEditStart(todo)}>編集</button>
                <button onClick={() => handleDelete(todo.id)}>削除</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
