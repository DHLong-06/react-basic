import { useTodos } from "../context/TodoContext";

export function StatsPage() {
  const { statistics } = useTodos();

  return (
    <div style={{ padding: 20, border: "1px solid #ddd", borderRadius: 10 }}>
      <h2>Thống kê chi tiết</h2>
      <p>Tổng cộng: <b>{statistics.total}</b></p>
      <p>Đang thực hiện: <b style={{ color: "orange" }}>{statistics.active}</b></p>
      <p>Đã hoàn thành: <b style={{ color: "green" }}>{statistics.done}</b></p>
    </div>
  );
}
