import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import { useTodos } from "../context/TodoContext";
import { TodoForm } from "../components/TodoForm";
import { TodoToolbar } from "../components/TodoToolbar";

export function TodoPage() {
  const { 
    todos, loading, searchKeyword, 
    handleToggleStatus, handleEditTodo, handleDeleteTodo 
  } = useTodos();
  
  const { pathname } = useLocation();

  const visibleTodos = useMemo(() => {
    let result = todos;

    if (pathname === "/active") result = result.filter(t => !t.completed);
    if (pathname === "/done") result = result.filter(t => t.completed);

    const keyword = searchKeyword.trim().toLowerCase();
    if (keyword) {
      result = result.filter(t => t.title.toLowerCase().includes(keyword));
    }

    return result;
  }, [todos, pathname, searchKeyword]);

  if (loading) return <p>Đang tải dữ liệu...</p>;

  return (
    <>
      <TodoForm />
      <TodoToolbar />

      {visibleTodos.length === 0 ? (
        <div style={{ padding: 40, border: "2px dashed #eee", textAlign: "center", color: "#999" }}>
          Chưa có mục nào ở đây!
        </div>
      ) : (
        <div style={{ display: "grid", gap: 10 }}>
          {visibleTodos.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: 12, border: "1px solid #eee", borderRadius: 10,
                background: item.completed ? "#f9f9f9" : "#fff"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => handleToggleStatus(item.id)}
                />
                <span style={{ textDecoration: item.completed ? "line-through" : "none", color: item.completed ? "#aaa" : "#333" }}>
                  {item.title}
                </span>
              </div>

              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => handleEditTodo(item.id)}>Sửa</button>
                <button onClick={() => handleDeleteTodo(item.id)} style={{ color: "red" }}>Xoá</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
