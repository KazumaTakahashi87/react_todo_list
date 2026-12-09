import "./App.css";

function App() {
  const todos = [
    { id: 1, text: "掃除", completed: true },
    { id: 2, text: "洗濯", completed: true },
    { id: 3, text: "買い物", completed: false },
  ];

  return (
    <div>
      <h1>ToDo リスト</h1>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <input type="checkbox" checked={todo.completed} readOnly />
            {todo.text}
            <button>編集</button>
            <button>削除</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
