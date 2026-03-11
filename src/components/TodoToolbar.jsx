import { useTodos } from "../context/TodoContext";

export function TodoToolbar() {
  const { searchKeyword, setSearchKeyword, handleClearDone } = useTodos();

  return (
    <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
      <input
        value={searchKeyword}
        onChange={(e) => setSearchKeyword(e.target.value)}
        placeholder="Tìm kiếm nhanh..."
        style={{ flex: 1, padding: 10, borderRadius: 8, border: "1px solid #ccc" }}
      />
      <button onClick={handleClearDone}>Xoá hết đã xong</button>
    </div>
  );
}
