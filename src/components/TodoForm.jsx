import { useTodos } from "../context/TodoContext";

export function TodoForm() {
  const { textInput, setTextInput, handleAddTodo, errorMessage } = useTodos();

  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", gap: 8 }}>
        <input
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddTodo()}
          placeholder="Bạn cần làm gì?"
          style={{ flex: 1, padding: 10, borderRadius: 8, border: "1px solid #ccc" }}
        />
        <button onClick={handleAddTodo}>Thêm</button>
      </div>

      {errorMessage && (
        <p style={{ color: "red", marginTop: 8 }}>{errorMessage}</p>
      )}
    </div>
  );
}
