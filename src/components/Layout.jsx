import { NavLink } from "react-router-dom";
import { useTodos } from "../context/TodoContext";

export function Layout({ children }) {
  const { isSaving, statistics } = useTodos();

  const navStyle = ({ isActive }) => ({
    padding: "8px 12px",
    borderRadius: "8px",
    textDecoration: "none",
    color: isActive ? "#fff" : "#222",
    background: isActive ? "#222" : "#f0f0f0",
  });

  return (
    <div style={{ maxWidth: 760, margin: "40px auto", padding: 20, fontFamily: "Arial" }}>
      <h1>Todo App - React Cơ Bản</h1>
      <p style={{ color: "#555" }}>Giao diện cực kỳ đơn giản cho người mới bắt đầu.</p>

      <nav style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <NavLink to="/" style={navStyle}>Tất cả</NavLink>
        <NavLink to="/active" style={navStyle}>Đang làm</NavLink>
        <NavLink to="/done" style={navStyle}>Đã xong</NavLink>
        <NavLink to="/stats" style={navStyle}>Thống kê</NavLink>
      </nav>

      <div style={{ marginBottom: 16, padding: 12, background: "#fafafa", border: "1px solid #eee", borderRadius: 10 }}>
        <strong>Trạng thái:</strong> {statistics.total} tổng | {statistics.active} đang làm | {statistics.done} đã xong | {isSaving ? "Đang lưu..." : "Đã lưu"}
      </div>

      {children}
    </div>
  );
}
